import type { BlockchainPort, TxResult } from "@template/domain/src/ports/BlockchainPort"
import { SuiClient } from "@mysten/sui.js"
import * as Donations from "@template/sui-artifacts/donations"

export function createSuiPort(): BlockchainPort {
  const rpc = process.env.NEXT_PUBLIC_SUI_RPC || "http://127.0.0.1:9000"
  const client = new SuiClient({ url: rpc })
  const packageId = Donations.address.devnet
  return {
    async getBalance(_addr: string) { return "0" },
    async read({ contract, method, args }) {
      if (contract === "donations") return { method, args } as any
      throw new Error(`Unknown contract ${contract}`)
    },
    async tx({ contract, method, args }) {
      const res: TxResult = { txid: "sui-demo-tx", status: "pending" }; return res
    }
  }
}
