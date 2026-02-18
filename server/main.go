package main

import (
	"log"
	"net/http"
	"os"

	"github.com/joho/godotenv"
)

func main() {
	_ = godotenv.Load()
	addr := ":" + getEnv("PORT", "8080")

	http.HandleFunc("/api/health", cors(handleHealth))
	http.HandleFunc("/api/chat", cors(handleChat))
	http.HandleFunc("/api/chat/stream", cors(handleChatStream))

	if _, err := os.Stat("static"); err == nil {
		fs := http.FileServer(http.Dir("static"))
		http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
			path := "static" + r.URL.Path
			if _, err := os.Stat(path); os.IsNotExist(err) {
				http.ServeFile(w, r, "static/index.html")
				return
			}
			fs.ServeHTTP(w, r)
		})
		log.Println("Serving static files from ./static")
	}

	log.Printf("Server listening on %s", addr)
	log.Printf("LLM_BASE_URL=%s  LLM_MODEL=%s", getEnv("LLM_BASE_URL", "http://localhost:11434/v1"), getEnv("LLM_MODEL", "llama3.2"))
	if err := http.ListenAndServe(addr, nil); err != nil {
		log.Fatal(err)
	}
}

func handleHealth(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	_, _ = w.Write([]byte(`{"status":"ok"}`))
}
