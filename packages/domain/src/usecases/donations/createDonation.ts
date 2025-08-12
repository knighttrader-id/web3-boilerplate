import { BlockchainPort } from "../../ports/BlockchainPort"
export async function createDonation(chain: BlockchainPort, payload: { projectId: string; amount: string }) {
  return chain.tx({ contract: "donations", method: "donate", args: [payload.projectId, payload.amount] })
}
