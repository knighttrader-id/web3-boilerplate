import type { BlockchainPort, TxResult } from "@template/domain/src/ports/BlockchainPort"
import { Connection, clusterApiUrl } from "@solana/web3.js"
import * as Donations from "@template/solana-artifacts/donations"

export function createSolanaPort(): BlockchainPort {
  const rpc = process.env.NEXT_PUBLIC_SOLANA_RPC || clusterApiUrl("devnet")
  const conn = new Connection(rpc)
  const donations = Donations.address.devnet
  return {
    async getBalance(_addr: string) { return "0" },
    async read({ contract, method, args }) {
      if (contract === "donations") return { method, args } as any
      throw new Error(`Unknown contract ${contract}`)
    },
    async tx({ contract, method, args }) {
      const res: TxResult = { txid: "solana-demo-tx", status: "pending" }; return res
    }
  }
}
