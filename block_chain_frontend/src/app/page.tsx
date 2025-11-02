"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Loader2, Search, Plus, Pickaxe, Blocks, Clock } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Transaction {
  data: string
}

interface Block {
  index: number
  timestamp: string
  transactions: Transaction[]
  previousHash: string
  hash: string
  nonce: number
  merkleRoot: string
}

interface PendingTransactionsResponse {
  pendingTransactions: Transaction[]
  count: number
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8080"

export default function BlockchainApp() {
  const [blockchain, setBlockchain] = useState<Block[]>([])
  const [pendingTransactions, setPendingTransactions] = useState<Transaction[]>([])
  const [pendingCount, setPendingCount] = useState(0)
  const [newTransaction, setNewTransaction] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [searchResults, setSearchResults] = useState<Block[]>([])
  const [loading, setLoading] = useState({
    blockchain: false,
    pending: false,
    mining: false,
    adding: false,
    searching: false,
  })
  const { toast } = useToast()

  // Fetch blockchain data
  const fetchBlockchain = async () => {
    setLoading((prev) => ({ ...prev, blockchain: true }))
    try {
      console.log("Fetching blockchain from:", `${API_BASE}/chain`)
      const response = await fetch(`${API_BASE}/chain`)
      if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      const data = await response.json()
      console.log("Blockchain data received:", data)
      // Transform the data to match our interface
      const blocks = (data.chain || data).map((block: any) => ({
        ...block,
        previousHash: block.previousHash || block.prevHash || "",
        transactions: block.transactions.map((tx: any) => 
          typeof tx === 'string' ? { data: tx } : tx
        )
      }))
      setBlockchain(blocks)
    } catch (error) {
      console.error("Blockchain fetch error:", error)
      toast({
        title: "Error",
        description: `Failed to fetch blockchain data: ${error instanceof Error ? error.message : 'Unknown error'}`,
        variant: "destructive",
      })
    } finally {
      setLoading((prev) => ({ ...prev, blockchain: false }))
    }
  }

  // Fetch pending transactions
  const fetchPendingTransactions = async () => {
    setLoading((prev) => ({ ...prev, pending: true }))
    try {
      console.log("Fetching pending transactions from:", `${API_BASE}/pending`)
      const response = await fetch(`${API_BASE}/pending`)
      if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      const data: PendingTransactionsResponse = await response.json()
      console.log("Pending transactions data received:", data)
      // Handle both "pendingTransactions" and "pending" field names
      const transactions = data.pendingTransactions || (data as any).pending || []
      setPendingTransactions(transactions)
      setPendingCount(data.count || transactions.length || 0)
    } catch (error) {
      console.error("Pending transactions fetch error:", error)
      toast({
        title: "Error",
        description: `Failed to fetch pending transactions: ${error instanceof Error ? error.message : 'Unknown error'}`,
        variant: "destructive",
      })
    } finally {
      setLoading((prev) => ({ ...prev, pending: false }))
    }
  }

  // Add new transaction
  const addTransaction = async () => {
    if (!newTransaction.trim()) return

    setLoading((prev) => ({ ...prev, adding: true }))
    try {
      const response = await fetch(`${API_BASE}/tx`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ data: newTransaction }),
      })

      if (!response.ok) throw new Error("Failed to add transaction")

      setNewTransaction("")
      await fetchPendingTransactions()
      toast({
        title: "Success",
        description: "Transaction added successfully",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add transaction",
        variant: "destructive",
      })
    } finally {
      setLoading((prev) => ({ ...prev, adding: false }))
    }
  }

  // Mine block
  const mineBlock = async () => {
    setLoading((prev) => ({ ...prev, mining: true }))
    try {
      const response = await fetch(`${API_BASE}/mine`, {
        method: "POST",
      })

      if (!response.ok) throw new Error("Failed to mine block")

      await Promise.all([fetchBlockchain(), fetchPendingTransactions()])
      toast({
        title: "Success",
        description: "Block mined successfully!",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to mine block",
        variant: "destructive",
      })
    } finally {
      setLoading((prev) => ({ ...prev, mining: false }))
    }
  }

  // Search transactions
  const searchTransactions = async () => {
    if (!searchTerm.trim()) return

    setLoading((prev) => ({ ...prev, searching: true }))
    try {
      const response = await fetch(`${API_BASE}/search?q=${encodeURIComponent(searchTerm)}`)
      if (!response.ok) throw new Error("Failed to search transactions")
      const data = await response.json()
      // Transform search results to match our interface
      const results = (data.blocks || data).map((block: any) => ({
        ...block,
        previousHash: block.previousHash || block.prevHash || "",
        transactions: block.transactions.map((tx: any) => 
          typeof tx === 'string' ? { data: tx } : tx
        )
      }))
      setSearchResults(results)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to search transactions",
        variant: "destructive",
      })
    } finally {
      setLoading((prev) => ({ ...prev, searching: false }))
    }
  }

  // Load initial data
  useEffect(() => {
    fetchBlockchain()
    fetchPendingTransactions()
  }, [])

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString()
  }

  const truncateHash = (hash: string) => {
    return `${hash.substring(0, 8)}...${hash.substring(hash.length - 8)}`
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Blocks className="h-8 w-8" />
            Hamza Arshad Blockchain
          </h1>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Controls Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Add Transaction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Add Transaction
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Enter transaction data"
                value={newTransaction}
                onChange={(e) => setNewTransaction(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && addTransaction()}
              />
              <Button onClick={addTransaction} disabled={loading.adding || !newTransaction.trim()} className="w-full">
                {loading.adding && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Add Transaction
              </Button>
            </CardContent>
          </Card>

          {/* Mine Block */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Pickaxe className="h-5 w-5" />
                Mine Block
              </CardTitle>
              <CardDescription>Mine all pending transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={mineBlock}
                disabled={loading.mining || pendingCount === 0}
                className="w-full"
                variant="default"
              >
                {loading.mining && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Mine Block ({pendingCount} pending)
              </Button>
            </CardContent>
          </Card>

          {/* Search Transactions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5" />
                Search Transactions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                placeholder="Enter search term"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && searchTransactions()}
              />
              <Button
                onClick={searchTransactions}
                disabled={loading.searching || !searchTerm.trim()}
                className="w-full bg-transparent"
                variant="outline"
              >
                {loading.searching && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Search
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Pending Transactions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Pending Transactions ({pendingCount})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading.pending ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin" />
              </div>
            ) : pendingTransactions.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No pending transactions</p>
            ) : (
              <div className="space-y-2">
                {pendingTransactions.map((tx, index) => (
                  <div key={index} className="p-3 bg-muted rounded-lg">
                    <p className="text-sm">{tx.data}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Search Results */}
        {searchResults.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Search Results</CardTitle>
              <CardDescription>
                Found {searchResults.length} block(s) containing "{searchTerm}"
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {searchResults.map((block) => (
                  <div key={block.index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">Block #{block.index}</Badge>
                      <span className="text-sm text-muted-foreground">{formatTimestamp(block.timestamp)}</span>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div>
                        <strong>Hash:</strong> {truncateHash(block.hash)}
                      </div>
                      <div>
                        <strong>Transactions:</strong>
                      </div>
                      <ul className="list-disc list-inside ml-4 space-y-1">
                        {block.transactions.map((tx, txIndex) => (
                          <li key={txIndex} className="text-muted-foreground">
                            {tx.data}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Blockchain View */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Blocks className="h-5 w-5" />
              Blockchain ({blockchain.length} blocks)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading.blockchain ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin" />
              </div>
            ) : blockchain.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No blocks found</p>
            ) : (
              <div className="space-y-4">
                {blockchain.map((block) => (
                  <div key={block.index} className="p-6 border rounded-lg bg-card">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge variant="default">Block #{block.index}</Badge>
                          <span className="text-sm text-muted-foreground">{formatTimestamp(block.timestamp)}</span>
                        </div>
                        <div className="text-sm space-y-1">
                          <div>
                            <strong>Hash:</strong>{" "}
                            <code className="text-xs bg-muted px-1 rounded">{truncateHash(block.hash)}</code>
                          </div>
                          <div>
                            <strong>Previous Hash:</strong>{" "}
                            <code className="text-xs bg-muted px-1 rounded">{truncateHash(block.previousHash)}</code>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="text-sm space-y-1">
                          <div>
                            <strong>Nonce:</strong> {block.nonce}
                          </div>
                          <div>
                            <strong>Merkle Root:</strong>{" "}
                            <code className="text-xs bg-muted px-1 rounded">{truncateHash(block.merkleRoot)}</code>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Transactions ({block.transactions.length})</h4>
                      {block.transactions.length === 0 ? (
                        <p className="text-muted-foreground text-sm">No transactions</p>
                      ) : (
                        <ul className="space-y-1">
                          {block.transactions.map((tx, txIndex) => (
                            <li key={txIndex} className="text-sm p-2 bg-muted rounded">
                              {tx.data}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
