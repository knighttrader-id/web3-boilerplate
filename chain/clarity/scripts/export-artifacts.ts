import { writeFileSync, mkdirSync } from "fs"
import { resolve } from "path"
const out = resolve(__dirname, "../../../packages/artifacts/clarity-artifacts/donations.ts")
mkdirSync(resolve(out, ".."), { recursive: true })
writeFileSync(out, `export const address = { devnet: "ST...DONATIONS" }\nexport const abi = {} as const\nexport default abi\n`)
console.log("Clarity artifacts exported")
