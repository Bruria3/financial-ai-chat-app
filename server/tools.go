package main

import (
	"encoding/json"
	"fmt"
)

type ToolDef struct {
	Type     string       `json:"type"`
	Function FunctionDef  `json:"function"`
}

type FunctionDef struct {
	Name        string          `json:"name"`
	Description string          `json:"description"`
	Parameters  json.RawMessage `json:"parameters"`
}

type ToolCall struct {
	ID       string `json:"id"`
	Type     string `json:"type"`
	Function struct {
		Name      string `json:"name"`
		Arguments string `json:"arguments"`
	} `json:"function"`
}

var contactToolDef = ToolDef{
	Type: "function",
	Function: FunctionDef{
		Name:        "send_contact_email",
		Description: "Send the user's contact details to Yedidia Reznik so he can follow up. Use this when the user wants to be contacted by Yedidia.",
		Parameters: json.RawMessage(`{
			"type": "object",
			"properties": {
				"name":  { "type": "string", "description": "The user's full name" },
				"phone": { "type": "string", "description": "The user's phone number" },
				"email": { "type": "string", "description": "The user's email address (optional)" },
				"topic": { "type": "string", "description": "Brief summary of what the user wants to discuss" }
			},
			"required": ["name", "phone", "topic"]
		}`),
	},
}

func getToolDefs() []ToolDef {
	return []ToolDef{contactToolDef}
}

func executeTool(name string, rawArgs string) (string, error) {
	switch name {
	case "send_contact_email":
		var args struct {
			Name  string `json:"name"`
			Phone string `json:"phone"`
			Email string `json:"email"`
			Topic string `json:"topic"`
		}
		if err := json.Unmarshal([]byte(rawArgs), &args); err != nil {
			return "", fmt.Errorf("invalid arguments: %w", err)
		}
		if err := sendContactEmail(args.Name, args.Phone, args.Email, args.Topic); err != nil {
			return "", err
		}
		return "Email sent successfully to Yedidia with the user's contact details.", nil
	default:
		return "", fmt.Errorf("unknown tool: %s", name)
	}
}
