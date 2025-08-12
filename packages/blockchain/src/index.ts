import type { BlockchainPort } from "@template/domain/src/ports/BlockchainPort"
let cached: BlockchainPort | null = null
export async function getChain(): Promise<BlockchainPort> {
  if (cached) return cached
  const key = (process.env.NEXT_PUBLIC_CHAIN || process.env.CHAIN || "evm") as string
  if (key === "evm") cached = (await import("@template/kits-evm")).createEvmPort()
  else if (key === "clarity") cached = (await import("@template/kits-clarity")).createClarityPort()
  else if (key === "move") cached = (await import("@template/kits-move")).createMovePort()
  else if (key === "solana") cached = (await import("@template/kits-solana")).createSolanaPort()
  else if (key === "sui") cached = (await import("@template/kits-sui")).createSuiPort()
  else throw new Error(`Unsupported chain: ${key}`)
  return cached
}
