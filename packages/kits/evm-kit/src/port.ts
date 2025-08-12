import { createPublicClient, http } from "viem"
import type { BlockchainPort, TxResult } from "@template/domain/src/ports/BlockchainPort"
import * as Donations from "@template/evm-artifacts/donations"

export function createEvmPort(): BlockchainPort {
  const rpc = process.env.NEXT_PUBLIC_EVM_RPC || "http://127.0.0.1:8545"
  const client = createPublicClient({ transport: http(rpc) })
  const donations = Donations.address.devnet as `0x${string}`
  return {
    async getBalance(_addr: string) { return "0" },
    async read({ contract, method, args }) {
      if (contract === "donations") return { method, args } as any
      throw new Error(`Unknown contract ${contract}`)
    },
    async tx({ contract, method, args }) {
      const res: TxResult = { txid: "0x-demo", status: "pending" }; return res
    }
  }
}
