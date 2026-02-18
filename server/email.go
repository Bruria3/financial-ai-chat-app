package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
)

const resendAPI = "https://api.resend.com/emails"
const recipientEmail = "yedidya779@gmail.com"

type resendRequest struct {
	From    string   `json:"from"`
	To      []string `json:"to"`
	Subject string   `json:"subject"`
	HTML    string   `json:"html"`
}

func sendContactEmail(name, phone, email, topic string) error {
	apiKey := os.Getenv("RESEND_API_KEY")
	if apiKey == "" {
		return fmt.Errorf("RESEND_API_KEY not configured")
	}
	emailRow := ""
	if email != "" {
		emailRow = fmt.Sprintf(`<tr><td style="padding:8px;font-weight:bold;">אימייל:</td><td style="padding:8px;">%s</td></tr>`, email)
	}

	html := fmt.Sprintf(`
		<div dir="rtl" style="font-family:Arial,sans-serif;max-width:500px;margin:0 auto;">
			<h2 style="color:#1a1a2e;">פנייה חדשה מהצ'אט</h2>
			<table style="border-collapse:collapse;width:100%%;">
				<tr><td style="padding:8px;font-weight:bold;">שם:</td><td style="padding:8px;">%s</td></tr>
				<tr><td style="padding:8px;font-weight:bold;">טלפון:</td><td style="padding:8px;">%s</td></tr>
				%s
				<tr><td style="padding:8px;font-weight:bold;">נושא:</td><td style="padding:8px;">%s</td></tr>
			</table>
			<p style="color:#666;font-size:12px;margin-top:20px;">הודעה זו נשלחה אוטומטית מהצ'אט באתר.</p>
		</div>
	`, name, phone, emailRow, topic)

	payload := resendRequest{
		From:    "צ'אט אתר <onboarding@resend.dev>",
		To:      []string{recipientEmail},
		Subject: fmt.Sprintf("פנייה חדשה: %s - %s", name, topic),
		HTML:    html,
	}

	body, _ := json.Marshal(payload)
	req, err := http.NewRequest(http.MethodPost, resendAPI, bytes.NewReader(body))
	if err != nil {
		return fmt.Errorf("failed to create email request: %w", err)
	}
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+apiKey)

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		return fmt.Errorf("failed to send email: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode >= 400 {
		respBody, _ := io.ReadAll(resp.Body)
		return fmt.Errorf("resend API error %d: %s", resp.StatusCode, string(respBody))
	}

	return nil
}
