package main

import (
	"fmt"
	"strconv"
	"time"
)

// Block structure
type Block struct {
	Index        int      `json:"index"`
	Timestamp    string   `json:"timestamp"`
	Transactions []string `json:"transactions"`
	PrevHash     string   `json:"prevHash"`
	Hash         string   `json:"hash"`
	Nonce        int64    `json:"nonce"`
	MerkleRoot   string   `json:"merkleRoot"`
}

var Blockchain []Block
var PendingTransactions []string

// Difficulty: number of leading hex zeros
const Difficulty = 4

// InitBlockchain creates genesis block with roll number
func InitBlockchain() {
	Blockchain = []Block{}
	PendingTransactions = []string{}

	// first transaction = your roll number
	firstTx := "i22-1126"
	PendingTransactions = append(PendingTransactions, firstTx)

	// create genesis block using pending tx
	genesis := createGenesisBlock()
	Blockchain = append(Blockchain, genesis)

	// clear pending
	PendingTransactions = []string{}

	fmt.Println("Genesis block created with first transaction:", firstTx)
}

func createGenesisBlock() Block {
	index := 0
	timestamp := time.Now().UTC().Format(time.RFC3339)
	transactions := []string{"i22-1126"}
	merkle := ComputeMerkleRoot(transactions)
	nonce, hash := ProofOfWork(index, timestamp, transactions, "", merkle)
	return Block{
		Index:        index,
		Timestamp:    timestamp,
		Transactions: transactions,
		PrevHash:     "",
		Hash:         hash,
		Nonce:        nonce,
		MerkleRoot:   merkle,
	}
}

// AddBlock mines and appends a block
func AddBlock(transactions []string) Block {
	prev := Blockchain[len(Blockchain)-1]
	newIndex := prev.Index + 1
	timestamp := time.Now().UTC().Format(time.RFC3339)
	merkle := ComputeMerkleRoot(transactions)

	nonce, hash := ProofOfWork(newIndex, timestamp, transactions, prev.Hash, merkle)

	b := Block{
		Index:        newIndex,
		Timestamp:    timestamp,
		Transactions: transactions,
		PrevHash:     prev.Hash,
		Hash:         hash,
		Nonce:        nonce,
		MerkleRoot:   merkle,
	}
	Blockchain = append(Blockchain, b)
	return b
}

// Debug helper
func (b Block) String() string {
	return "Index:" + strconv.Itoa(b.Index) +
		" Hash:" + b.Hash +
		" Prev:" + b.PrevHash +
		" Nonce:" + strconv.FormatInt(b.Nonce, 10)
}
