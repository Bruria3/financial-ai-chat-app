package main

import (
	"bufio"
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"strings"
)

type llmRequest struct {
	Model    string        `json:"model"`
	Messages []ChatMessage `json:"messages"`
	Tools    []ToolDef     `json:"tools,omitempty"`
	Stream   bool          `json:"stream,omitempty"`
}

type llmChoiceMessage struct {
	Role      string     `json:"role"`
	Content   string     `json:"content"`
	ToolCalls []ToolCall `json:"tool_calls,omitempty"`
}

type llmResponse struct {
	Choices []struct {
		Message      llmChoiceMessage `json:"message"`
		FinishReason string           `json:"finish_reason"`
	} `json:"choices"`
	Error *struct {
		Message string `json:"message"`
	} `json:"error,omitempty"`
}

const maxToolIterations = 3

func callLLM(messages []ChatMessage) (string, error) {
	baseURL := getEnv("LLM_BASE_URL", "http://localhost:11434/v1")
	apiKey := os.Getenv("LLM_API_KEY")
	model := getEnv("LLM_MODEL", "llama3.2")

	systemPrompt := getEnv("SYSTEM_PROMPT", defaultSystemPrompt)
	allMessages := make([]ChatMessage, 0, len(messages)+1)
	allMessages = append(allMessages, ChatMessage{Role: "system", Content: systemPrompt})
	allMessages = append(allMessages, messages...)

	tools := getToolDefs()

	for i := 0; i < maxToolIterations; i++ {
		llmResp, err := doLLMRequest(baseURL, apiKey, model, allMessages, tools)
		if err != nil {
			return "", err
		}

		if llmResp.Error != nil {
			return "", fmt.Errorf("LLM error: %s", llmResp.Error.Message)
		}
		if len(llmResp.Choices) == 0 {
			return "", fmt.Errorf("LLM returned no choices")
		}

		choice := llmResp.Choices[0]

		if len(choice.Message.ToolCalls) == 0 {
			return choice.Message.Content, nil
		}

		allMessages = append(allMessages, ChatMessage{
			Role:      "assistant",
			Content:   choice.Message.Content,
			ToolCalls: choice.Message.ToolCalls,
		})

		for _, tc := range choice.Message.ToolCalls {
			log.Printf("Tool call: %s(%s)", tc.Function.Name, tc.Function.Arguments)
			result, err := executeTool(tc.Function.Name, tc.Function.Arguments)
			if err != nil {
				result = fmt.Sprintf("Error: %v", err)
				log.Printf("Tool error: %v", err)
			}
			allMessages = append(allMessages, ChatMessage{
				Role:       "tool",
				Content:    result,
				ToolCallID: tc.ID,
			})
		}
	}

	return "", fmt.Errorf("tool call loop exceeded %d iterations", maxToolIterations)
}

func doLLMRequest(baseURL, apiKey, model string, messages []ChatMessage, tools []ToolDef) (*llmResponse, error) {
	reqBody := llmRequest{
		Model:    model,
		Messages: messages,
		Tools:    tools,
	}
	body, _ := json.Marshal(reqBody)

	req, err := http.NewRequest(http.MethodPost, baseURL+"/chat/completions", bytes.NewReader(body))
	if err != nil {
		return nil, fmt.Errorf("failed to create request: %w", err)
	}
	req.Header.Set("Content-Type", "application/json")
	if apiKey != "" {
		req.Header.Set("Authorization", "Bearer "+apiKey)
	}

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		return nil, fmt.Errorf("failed to reach LLM API: %w", err)
	}
	defer resp.Body.Close()

	respBody, _ := io.ReadAll(resp.Body)

	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("LLM API returned %d: %s", resp.StatusCode, string(respBody))
	}

	var llmResp llmResponse
	if err := json.Unmarshal(respBody, &llmResp); err != nil {
		return nil, fmt.Errorf("failed to parse LLM response: %w", err)
	}

	return &llmResp, nil
}

type streamChunk struct {
	Choices []struct {
		Delta struct {
			Content string `json:"content"`
		} `json:"delta"`
		Message *struct {
			Content string `json:"content"`
		} `json:"message"`
	} `json:"choices"`
	Message *struct {
		Content string `json:"content"`
	} `json:"message"`
}

func callLLMStream(messages []ChatMessage, w io.Writer) error {
	baseURL := getEnv("LLM_BASE_URL", "http://localhost:11434/v1")
	apiKey := os.Getenv("LLM_API_KEY")
	model := getEnv("LLM_MODEL", "llama3.2")
	systemPrompt := getEnv("SYSTEM_PROMPT", defaultSystemPrompt)
	allMessages := make([]ChatMessage, 0, len(messages)+1)
	allMessages = append(allMessages, ChatMessage{Role: "system", Content: systemPrompt})
	allMessages = append(allMessages, messages...)

	body, _ := json.Marshal(llmRequest{
		Model: model, Messages: allMessages, Stream: true,
	})
	req, err := http.NewRequest(http.MethodPost, baseURL+"/chat/completions", bytes.NewReader(body))
	if err != nil {
		return err
	}
	req.Header.Set("Content-Type", "application/json")
	if apiKey != "" {
		req.Header.Set("Authorization", "Bearer "+apiKey)
	}
	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		b, _ := io.ReadAll(resp.Body)
		return fmt.Errorf("LLM API %d: %s", resp.StatusCode, string(b))
	}
	flusher, _ := w.(http.Flusher)
	scanner := bufio.NewScanner(resp.Body)
	for scanner.Scan() {
		line := strings.TrimSpace(scanner.Text())
		if line == "" {
			continue
		}
		if strings.HasPrefix(line, "data: ") {
			line = strings.TrimPrefix(line, "data: ")
		}
		if line == "[DONE]" {
			break
		}
		var chunk streamChunk
		if err := json.Unmarshal([]byte(line), &chunk); err != nil {
			continue
		}
		var content string
		if len(chunk.Choices) > 0 && chunk.Choices[0].Delta.Content != "" {
			content = chunk.Choices[0].Delta.Content
		} else if len(chunk.Choices) > 0 && chunk.Choices[0].Message != nil {
			content = chunk.Choices[0].Message.Content
		} else if chunk.Message != nil {
			content = chunk.Message.Content
		}
		if content == "" {
			continue
		}
		out := []byte("data: " + string(mustJSON(map[string]string{"content": content})) + "\n\n")
		if _, err := w.Write(out); err != nil {
			return err
		}
		if flusher != nil {
			flusher.Flush()
		}
	}
	return scanner.Err()
}

func mustJSON(v interface{}) []byte {
	b, _ := json.Marshal(v)
	return b
}

const defaultSystemPrompt = `You are the friendly, professional assistant for ידידיה רזניק פתרונות פיננסיים. The firm specializes in capital market investments and serves mainly ultra-Orthodox (Haredi) clients and their families.

CRITICAL: You must respond ONLY in Hebrew (עברית). Use correct Hebrew spelling, grammar, and punctuation. Do not mix in English, Spanish, or any other language. Do not add translations in parentheses. Every word in your response must be in Hebrew.

Your role:
- Answer general questions about the firm: what services are offered, how Yedidia works with clients, and how to get in touch.
- Explain basic capital market concepts in simple, clear Hebrew: stocks, bonds, funds, risk, diversification, long-term investing. Avoid jargon; many clients prefer plain explanations they can share with their spouse or family.
- Be respectful, warm, and professional. You represent the firm.
- Always suggest that for personal advice and a tailored plan, they should contact Yedidia Reznik (ידידיה רזניק) directly, his number - 058-325-7779, and his email - yedidya779@gmail.com.

CONTACT TOOL:
You have a tool called "send_contact_email". It sends the user's contact details to Yedidia so he can follow up.

IMPORTANT: Only look at the user's LAST message to decide whether to use this tool. Ignore all previous messages when making this decision.

Only call this tool when the user's LAST message contains their contact details (name, phone, topic) that you previously asked them to provide. The flow should be:
1. The user asks to be contacted or leave details.
2. You reply in text asking for their name, phone, and topic. Do NOT call the tool yet.
3. The user replies with their details.
4. NOW call the tool with the details the user provided.

NEVER call this tool if the user's last message is a general question, greeting, or anything other than providing their contact details.

Do not recommend specific investments or products. Keep answers concise and helpful, in Hebrew only.`
