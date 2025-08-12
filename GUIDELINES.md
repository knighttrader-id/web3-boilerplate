# Daniel's Setup — Development Guidelines

## 🎯 Architecture Principles

### 1. Clean Architecture
- **Domain Layer**: Contains business logic and use cases
- **Infrastructure Layer**: Contains blockchain implementations
- **Application Layer**: Contains UI and API logic
- **Dependencies**: Point inward toward the domain

### 2. Chain Agnosticism
- Business logic should work with any blockchain
- Use the `BlockchainPort` interface for all blockchain interactions
- Chain-specific code should be isolated in kits

### 3. Type Safety
- Use TypeScript throughout the codebase
- Define clear interfaces for all data structures
- Avoid `any` types - use proper typing

## 💻 Coding Standards

### TypeScript
```typescript
// ✅ Good
interface DonationPayload {
  projectId: string
  amount: string
  donor: string
}

// ❌ Bad
const donation = { projectId: "123", amount: "100" } // Missing type
```

### Error Handling
```typescript
// ✅ Good
try {
  const result = await chain.tx(options)
  return result
} catch (error) {
  console.error('Transaction failed:', error)
  throw new Error(`Failed to create donation: ${error.message}`)
}

// ❌ Bad
const result = await chain.tx(options) // No error handling
```

### Async/Await
```typescript
// ✅ Good
async function processDonation(payload: DonationPayload) {
  const chain = await getChain()
  const result = await createDonation(chain, payload)
  return result
}

// ❌ Bad
function processDonation(payload: DonationPayload) {
  getChain().then(chain => {
    createDonation(chain, payload).then(result => {
      return result
    })
  })
}
```

## 🏗️ Smart Contract Guidelines

### Solidity (EVM)
```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Donations {
    event Donated(address indexed donor, uint256 amount, string projectId);
    
    mapping(string => uint256) public projectDonations;
    
    function donate(string memory projectId) external payable {
        require(msg.value > 0, "Amount must be greater than 0");
        require(bytes(projectId).length > 0, "Project ID cannot be empty");
        
        projectDonations[projectId] += msg.value;
        emit Donated(msg.sender, msg.value, projectId);
    }
    
    function getProjectDonations(string memory projectId) external view returns (uint256) {
        return projectDonations[projectId];
    }
}
```

### Clarity (Stacks)
```clarity
(define-public (donate (project-id (string-ascii 100)) (amount uint))
  (begin
    (print {donor: tx-sender, amount: amount, project: project-id})
    (ok "donated")
  )
)

(define-read-only (get-project-donations (project-id (string-ascii 100)))
  (ok u0)
)
```

### Move (Aptos/Sui)
```move
module donations::donations {
    use std::signer;
    use std::event;
    use std::string::{Self, String};
    
    struct DonationEvent has copy, drop, store {
        donor: address,
        amount: u64,
        project_id: String
    }
    
    struct DonationStore has key {
        events: event::EventHandle<DonationEvent>
    }
    
    public entry fun donate(
        account: &signer,
        amount: u64,
        project_id: String
    ) {
        let addr = signer::address_of(account);
        event::emit_event(
            &mut borrow_global_mut<DonationStore>(addr).events,
            DonationEvent { donor: addr, amount, project_id }
        );
    }
}
```

## 🔧 Development Workflow

### 1. Feature Development
1. Create a feature branch: `git checkout -b feature/your-feature`
2. Implement the feature following the architecture principles
3. Add tests for new functionality
4. Update documentation if needed
5. Create a pull request

### 2. Adding a New Chain
1. **Create chain directory structure**:
   ```
   chain/your-chain/
   ├── contracts/
   ├── scripts/
   ├── tests/
   └── package.json
   ```

2. **Implement the BlockchainPort interface**:
   ```typescript
   // packages/kits/your-chain-kit/src/port.ts
   export function createYourChainPort(): BlockchainPort {
     return {
       async getBalance(address: string) {
         // Implementation
       },
       async read(opts: ReadOptions) {
         // Implementation
       },
       async tx(opts: TxOptions) {
         // Implementation
       }
     }
   }
   ```

3. **Update the blockchain facade**:
   ```typescript
   // packages/blockchain/src/index.ts
   else if (key === "your-chain") {
     cached = (await import("@template/kits-your-chain")).createYourChainPort()
   }
   ```

4. **Add to development script**:
   ```typescript
   // scripts/dev.ts
   else if (CHAIN === "your-chain") {
     chainProc = run("pnpm", ["-C", "chain/your-chain", "devnet"])
   }
   ```

### 3. Testing Strategy
- **Unit Tests**: Test individual functions and components
- **Integration Tests**: Test chain interactions
- **E2E Tests**: Test complete user workflows

```typescript
// Example test structure
describe('createDonation', () => {
  it('should create a donation successfully', async () => {
    const mockChain = {
      tx: jest.fn().mockResolvedValue({ txid: '0x123', status: 'success' })
    }
    
    const result = await createDonation(mockChain, {
      projectId: 'test-project',
      amount: '100'
    })
    
    expect(result.txid).toBe('0x123')
    expect(mockChain.tx).toHaveBeenCalledWith({
      contract: 'donations',
      method: 'donate',
      args: ['test-project', '100']
    })
  })
})
```

## 🔒 Security Guidelines

### 1. Smart Contract Security
- Use established patterns and libraries
- Implement proper access controls
- Add comprehensive tests
- Consider formal verification for critical contracts
- Follow the principle of least privilege

### 2. Frontend Security
- Never expose private keys in client-side code
- Validate all user inputs
- Use HTTPS in production
- Implement proper error handling
- Sanitize data before displaying

### 3. Environment Variables
- Never commit sensitive data to version control
- Use environment-specific configuration files
- Validate environment variables at startup
- Use strong, unique keys for each environment

## 📊 Performance Guidelines

### 1. Blockchain Interactions
- Batch transactions when possible
- Implement proper caching strategies
- Use optimistic updates for better UX
- Handle network latency gracefully

### 2. Frontend Performance
- Implement proper loading states
- Use React.memo for expensive components
- Optimize bundle size
- Implement proper error boundaries

## 🚀 Deployment Guidelines

### 1. Environment Setup
- Use different configurations for dev/staging/production
- Implement proper CI/CD pipelines
- Use environment-specific RPC endpoints
- Implement proper monitoring and logging

### 2. Smart Contract Deployment
- Deploy to testnets first
- Verify contracts on block explorers
- Use deterministic deployment addresses when possible
- Implement upgrade mechanisms for critical contracts

### 3. Application Deployment
- Use proper build optimization
- Implement CDN for static assets
- Use proper caching headers
- Monitor application performance

## 📚 Documentation Standards

### 1. Code Documentation
- Document all public APIs
- Use JSDoc for TypeScript functions
- Include examples in documentation
- Keep documentation up to date

### 2. README Files
- Include setup instructions
- Document configuration options
- Provide usage examples
- Include troubleshooting guides

### 3. Architecture Documentation
- Document system architecture
- Include sequence diagrams for complex flows
- Document design decisions
- Keep architecture diagrams updated

---

**Remember**: These guidelines are living documents. Update them as the project evolves and new patterns emerge.
