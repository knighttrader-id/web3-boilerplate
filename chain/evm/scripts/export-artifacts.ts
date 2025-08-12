import { writeFileSync, mkdirSync } from "fs"
import { resolve } from "path"
const out = resolve(__dirname, "../../../packages/artifacts/evm-artifacts/donations.ts")
mkdirSync(resolve(out, ".."), { recursive: true })
writeFileSync(out, `export const address = { devnet: "0x...deployed" }\nexport const abi = [] as const\nexport default abi\n`)
console.log("EVM artifacts exported (placeholder)")
