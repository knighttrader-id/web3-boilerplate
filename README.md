# Daniel's Setup — Chain-Agnostic Web3 Monorepo

A comprehensive, production-ready web3 development environment supporting multiple blockchain networks with a clean, maintainable architecture.

## 🚀 Features

- **Multi-Chain Support**: EVM (Polygon/Arbitrum/Optimism), Stacks/Clarity, Aptos (Move), Solana, Sui
- **Clean Architecture**: Domain-driven design with ports/adapters pattern
- **Full-Stack Applications**: User-facing app and admin dashboard
- **Smart Contract Management**: Automated deployment and artifact generation
- **Type Safety**: Full TypeScript support across the stack
- **Monorepo Structure**: Efficient development with pnpm workspaces

## 📁 Project Structure

```
daniels-setup/
├── apps/                    # Next.js applications
│   ├── web-user/           # User-facing application (port 3000)
│   └── web-admin/          # Admin dashboard (port 3001)
├── chain/                  # Smart contracts and blockchain code
│   ├── evm/               # Solidity contracts (Hardhat)
│   ├── clarity/           # Stacks/Clarity contracts
│   ├── move/              # Aptos Move contracts
│   ├── solana/            # Solana programs (Rust)
│   └── sui/               # Sui Move contracts
├── packages/              # Shared packages
│   ├── domain/            # Business logic and use cases
│   ├── blockchain/        # Blockchain abstraction layer
│   ├── kits/              # Chain-specific implementations
│   └── artifacts/         # Generated contract artifacts
└── scripts/               # Development and deployment scripts
```

## 🛠️ Quick Start

### Prerequisites

- Node.js 18+ 
- pnpm 9+
- Git

### Installation

1. **Clone and install dependencies**
   ```bash
   git clone <your-repo-url>
   cd daniels-setup
   pnpm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

3. **Choose your blockchain**
   ```bash
   # Set your preferred chain (default: evm)
   export CHAIN=evm  # Options: evm, clarity, move, solana, sui
   ```

4. **Start development**
   ```bash
   pnpm dev
   ```

This will start:
- Local blockchain network (chain-specific)
- User application at http://localhost:3000
- Admin dashboard at http://localhost:3001

## 🔧 Configuration

### Environment Variables

The project uses environment variables for configuration. Copy `.env.example` to `.env.local` and update the values:

```bash
cp .env.example .env.local
```

Key configuration options:

- **CHAIN**: Choose your blockchain (evm, clarity, move, solana, sui)
- **RPC URLs**: Configure endpoints for your chosen chains
- **Deployment Keys**: Set private keys for contract deployment (production only)

### Chain-Specific Setup

Each blockchain has its own development environment:

- **EVM**: Hardhat with local network
- **Clarity**: Stacks local development
- **Move**: Aptos local development  
- **Solana**: Local validator
- **Sui**: Local development network

## 🏗️ Architecture

### Domain Layer
The core business logic is chain-agnostic and defined in `packages/domain/`:

```typescript
// Example use case
export async function createDonation(
  chain: BlockchainPort, 
  payload: { projectId: string; amount: string }
) {
  return chain.tx({ 
    contract: "donations", 
    method: "donate", 
    args: [payload.projectId, payload.amount] 
  })
}
```

### Blockchain Port
A unified interface for all blockchain interactions:

```typescript
export interface BlockchainPort {
  getBalance(address: string): Promise<string>
  read<T = unknown>(opts: ReadOptions): Promise<T>
  tx(opts: TxOptions): Promise<TxResult>
}
```

### Chain Kits
Chain-specific implementations that conform to the `BlockchainPort` interface.

## 📱 Applications

### Web User App (`apps/web-user/`)
- **Port**: 3000
- **Features**: 
  - Wallet connection
  - Transaction forms
  - Project browsing
  - Chain switching
  - Dashboard

### Web Admin App (`apps/web-admin/`)
- **Port**: 3001  
- **Features**:
  - Admin dashboard
  - Project management
  - Attestation system
  - Analytics

## 🔄 Development Workflow

### Adding a New Chain

1. **Create chain directory** in `chain/`
2. **Implement smart contracts** for your chain
3. **Create kit implementation** in `packages/kits/`
4. **Add artifacts** in `packages/artifacts/`
5. **Update blockchain facade** in `packages/blockchain/`

### Smart Contract Development

```bash
# EVM (Hardhat)
cd chain/evm
pnpm deploy:local

# Clarity
cd chain/clarity
pnpm deploy

# Move
cd chain/move
pnpm deploy

# Solana
cd chain/solana
pnpm deploy

# Sui
cd chain/sui
pnpm deploy
```

### Testing

```bash
# Run all tests
pnpm test

# Chain-specific tests
pnpm -C chain/evm test
pnpm -C chain/clarity test
```

## 🚀 Deployment

### Production Deployment

1. **Set environment variables** for production networks
2. **Deploy smart contracts**:
   ```bash
   pnpm -C chain/evm deploy:polygon
   pnpm -C chain/evm deploy:arbitrum
   pnpm -C chain/evm deploy:optimism
   ```
3. **Build applications**:
   ```bash
   pnpm build
   ```
4. **Deploy to your hosting platform**

### Artifact Management

Contract artifacts are automatically generated and updated:

```bash
# Export artifacts for all chains
pnpm artifacts
```

## 📚 Documentation

- **[GUIDELINES.md](./GUIDELINES.md)**: Development guidelines and best practices
- **[Chain-specific docs](./chain/)**: Documentation for each blockchain
- **[API Reference](./packages/)**: Package documentation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## �� License

[Your License Here]

## 🆘 Support

For questions and support:
- Create an issue in the repository
- Check the documentation
- Review the example implementations

---

**Built with ❤️ for the Web3 community**
