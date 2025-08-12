import type { BlockchainPort, TxResult } from "@template/domain/src/ports/BlockchainPort"
import { Aptos, AptosConfig, Network } from "aptos"
import * as Donations from "@template/move-artifacts/donations"

export function createMovePort(): BlockchainPort {
  const nodeUrl = process.env.NEXT_PUBLIC_APTOS_NODE || "http://127.0.0.1:8080"
  const client = new Aptos(new AptosConfig({ fullnode: nodeUrl as any, network: Network.CUSTOM }))
  const donations = Donations.address.devnet
  return {
    async getBalance(_addr: string) { return "0" },
    async read({ contract, method, args }) {
      if (contract === "donations") return { method, args } as any
      throw new Error(`Unknown contract ${contract}`)
    },
    async tx({ contract, method, args }) {
      const res: TxResult = { txid: "aptos-demo-tx", status: "pending" }; return res
    }
  }
}
