import { writeFileSync, mkdirSync } from "fs"
import { resolve } from "path"
const out = resolve(__dirname, "../../../packages/artifacts/move-artifacts/donations.ts")
mkdirSync(resolve(out, ".."), { recursive: true })
writeFileSync(out, `export const address = { devnet: "0x1::donations" }\nexport const abi = {} as const\nexport default abi\n`)
console.log("Move artifacts exported")
