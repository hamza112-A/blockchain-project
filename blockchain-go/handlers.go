package main

import (
	"encoding/json"
	"net/http"
	"strings"
)

// GET / -> API overview
func handleRoot(w http.ResponseWriter, r *http.Request) {
	if r.URL.Path != "/" {
		http.NotFound(w, r)
		return
	}

	apiInfo := map[string]interface{}{
		"name":        "Blockchain API",
		"description": "Simple blockchain implementation in Go",
		"endpoints": map[string]interface{}{
			"GET /":        "This API overview",
			"GET /chain":   "Get the full blockchain",
			"GET /pending": "Get pending transactions",
			"GET /search":  "Search transactions (use ?q=term)",
			"POST /tx":     "Add a new transaction (JSON: {\"data\":\"your_data\"})",
			"POST /mine":   "Mine pending transactions into a new block",
		},
		"examples": map[string]string{
			"View blockchain":     "GET /chain",
			"View pending txs":    "GET /pending",
			"Search transactions": "GET /search?q=test",
			"Add transaction":     "POST /tx with {\"data\":\"Hello World\"}",
			"Mine block":          "POST /mine",
		},
	}

	writeJSON(w, apiInfo)
}

// POST /tx  body: {"data":"some string"}
func handleAddTransaction(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		writeJSON(w, map[string]string{"error": "use POST"})
		return
	}
	var body struct {
		Data string `json:"data"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		writeJSON(w, map[string]string{"error": "invalid body"})
		return
	}
	if strings.TrimSpace(body.Data) == "" {
		writeJSON(w, map[string]string{"error": "data empty"})
		return
	}
	PendingTransactions = append(PendingTransactions, body.Data)
	writeJSON(w, map[string]interface{}{
		"status":       "ok",
		"pendingCount": len(PendingTransactions),
	})
}

// POST /mine -> mines pending txs into a block
func handleMine(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		writeJSON(w, map[string]string{"error": "use POST"})
		return
	}
	if len(PendingTransactions) == 0 {
		writeJSON(w, map[string]string{"error": "no pending transactions"})
		return
	}
	txs := append([]string{}, PendingTransactions...)
	PendingTransactions = []string{}

	newBlock := AddBlock(txs)
	writeJSON(w, newBlock)
}

// GET /chain -> full blockchain
func handleGetChain(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, Blockchain)
}

// GET /search?q=term -> search txs
func handleSearch(w http.ResponseWriter, r *http.Request) {
	q := r.URL.Query().Get("q")
	if strings.TrimSpace(q) == "" {
		writeJSON(w, map[string]string{"error": "query missing"})
		return
	}
	var results []Block
	for _, b := range Blockchain {
		for _, t := range b.Transactions {
			if strings.Contains(strings.ToLower(t), strings.ToLower(q)) {
				results = append(results, b)
				break
			}
		}
	}
	writeJSON(w, results)
}

// GET /pending -> pending txs
func handlePending(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, map[string]interface{}{
		"pending": PendingTransactions,
		"count":   len(PendingTransactions),
	})
}
