package main

import (
	"encoding/json"
	"log"
	"net/http"
)

func main() {
	// initialize blockchain (creates genesis with your roll number)
	InitBlockchain()

	http.HandleFunc("/", handleRoot)             // GET -> API overview
	http.HandleFunc("/tx", handleAddTransaction) // POST {"data":"string"}
	http.HandleFunc("/mine", handleMine)         // POST -> mines pending txs
	http.HandleFunc("/chain", handleGetChain)    // GET -> full chain
	http.HandleFunc("/search", handleSearch)     // GET ?q=term
	http.HandleFunc("/pending", handlePending)   // GET -> pending txs

	log.Println("Blockchain server running on http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}

// helper to send JSON
func writeJSON(w http.ResponseWriter, v interface{}) {
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(v)
}
