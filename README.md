# Blockchain Project

A full-stack blockchain implementation with a Go backend and Next.js frontend.

## 🚀 Features

### Backend (Go)
- **Blockchain Core**: Custom blockchain implementation with proof of work
- **Merkle Tree**: Efficient transaction verification using Merkle trees
- **Mining**: Proof of Work consensus mechanism
- **REST API**: HTTP handlers for blockchain operations
- **Block Validation**: Robust block and transaction validation

### Frontend (Next.js)
- **Modern UI**: Built with Next.js 14+ and React
- **TypeScript**: Full type safety
- **TailwindCSS**: Beautiful and responsive design
- **Component Library**: Reusable UI components (buttons, cards, badges, toasts)
- **Real-time Updates**: Live blockchain state visualization

## 📁 Project Structure

```
.
├── blockchain-go/          # Go backend
│   ├── blockchain.go       # Core blockchain logic
│   ├── pow.go             # Proof of Work implementation
│   ├── merkle.go          # Merkle tree implementation
│   ├── handlers.go        # HTTP API handlers
│   └── main.go            # Entry point
│
└── block_chain_frontend/   # Next.js frontend
    ├── src/
    │   ├── app/           # Next.js app directory
    │   ├── components/    # React components
    │   ├── hooks/         # Custom React hooks
    │   └── lib/           # Utility functions
    └── public/            # Static assets
```

## 🛠️ Installation

### Backend Setup

```bash
cd blockchain-go
go mod download
go run main.go
```

The server will start on `http://localhost:8080`

### Frontend Setup

```bash
cd block_chain_frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:3000`

## 🔧 Technologies Used

### Backend
- Go 1.21+
- Standard library HTTP server
- Crypto/SHA256 for hashing

### Frontend
- Next.js 14+
- React 18+
- TypeScript
- TailwindCSS
- Radix UI components

## 📚 API Endpoints

- `GET /blockchain` - Get the entire blockchain
- `POST /block` - Create a new block
- `GET /validate` - Validate the blockchain
- `GET /mine` - Mine a new block

## 🎯 Key Concepts

### Proof of Work
The blockchain uses a proof of work consensus mechanism where miners must solve a computational puzzle to add blocks.

### Merkle Trees
Transactions are organized in a Merkle tree structure for efficient verification and data integrity.

### Immutability
Once a block is added and verified, it cannot be altered without invalidating the entire chain.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**hamza112-A**

---

⭐ Star this repository if you find it helpful!
