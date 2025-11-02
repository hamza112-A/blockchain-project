package main

import (
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"strconv"
	"strings"
	"time"
)

// CalculateHash builds sha256 hash for block candidate
func CalculateHash(index int, timestamp string, prevHash string, nonce int64, merkle string) string {
	record := strconv.Itoa(index) + timestamp + merkle + prevHash + strconv.FormatInt(nonce, 10)
	h := sha256.Sum256([]byte(record))
	return hex.EncodeToString(h[:])
}

// ProofOfWork mines until hash has Difficulty leading zeros
func ProofOfWork(index int, timestamp string, txs []string, prevHash string, merkle string) (int64, string) {
	var nonce int64 = 0
	target := strings.Repeat("0", Difficulty)
	start := time.Now()
	for {
		hash := CalculateHash(index, timestamp, prevHash, nonce, merkle)
		if strings.HasPrefix(hash, target) {
			elapsed := time.Since(start)
			fmt.Printf("Mined block idx=%d nonce=%d hash=%s time=%s\n", index, nonce, hash, elapsed)
			return nonce, hash
		}
		nonce++
	}
}
