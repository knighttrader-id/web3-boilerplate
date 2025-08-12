import { writeFileSync, mkdirSync } from "fs"
import { resolve } from "path"
const out = resolve(__dirname, "../../../packages/artifacts/solana-artifacts/donations.ts")
mkdirSync(resolve(out, ".."), { recursive: true })
writeFileSync(out, `export const address = { devnet: "Donations111111111111111111111111111111111" }\nexport const idl = {} as const\nexport default idl\n`)
console.log("Solana artifacts exported")
