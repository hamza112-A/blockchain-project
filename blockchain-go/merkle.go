package main

import (
	"crypto/sha256"
	"encoding/hex"
)

// hashString returns sha256 hex
func hashString(s string) string {
	h := sha256.Sum256([]byte(s))
	return hex.EncodeToString(h[:])
}

// ComputeMerkleRoot for given transactions
func ComputeMerkleRoot(txs []string) string {
	if len(txs) == 0 {
		return ""
	}

	// leaves
	leaves := make([]string, len(txs))
	for i, t := range txs {
		leaves[i] = hashString(t)
	}

	// reduce to root
	for len(leaves) > 1 {
		var next []string
		for i := 0; i < len(leaves); i += 2 {
			if i+1 < len(leaves) {
				next = append(next, hashString(leaves[i]+leaves[i+1]))
			} else {
				next = append(next, hashString(leaves[i]+leaves[i]))
			}
		}
		leaves = next
	}
	return leaves[0]
}
