import type { BlockchainPort, TxResult } from "@template/domain/src/ports/BlockchainPort"
import { StacksMocknet } from "@stacks/network"
import * as Donations from "@template/clarity-artifacts/donations"

export function createClarityPort(): BlockchainPort {
  const api = process.env.NEXT_PUBLIC_STACKS_API || "http://localhost:20443"
  const network = new StacksMocknet({ url: api })
  const donations = Donations.address.devnet
  return {
    async getBalance(_addr: string) { return "0" },
    async read({ contract, method, args }) {
      if (contract === "donations") return { method, args } as any
      throw new Error(`Unknown contract ${contract}`)
    },
    async tx({ contract, method, args }) {
      const res: TxResult = { txid: "0x-clarity-demo", status: "pending" }; return res
    }
  }
}
