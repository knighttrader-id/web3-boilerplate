import { spawn } from "node:child_process"

const CHAIN = process.env.CHAIN || "evm"
function run(cmd: string, args: string[]) {
  const p = spawn(cmd, args, { stdio: "inherit", shell: process.platform === "win32" })
  p.on("exit", (code) => process.exit(code ?? 0))
  return p
}

let chainProc: any
if (CHAIN === "clarity") chainProc = run("pnpm", ["-C", "chain/clarity", "devnet"])
else if (CHAIN === "evm") chainProc = run("pnpm", ["-C", "chain/evm", "devnet"])
else if (CHAIN === "move") chainProc = run("pnpm", ["-C", "chain/move", "devnet"])
else if (CHAIN === "solana") chainProc = run("pnpm", ["-C", "chain/solana", "devnet"])
else if (CHAIN === "sui") chainProc = run("pnpm", ["-C", "chain/sui", "devnet"])
else { console.error(`Unsupported CHAIN: ${CHAIN}`); process.exit(1) }

const user = run("pnpm", ["-C", "apps/web-user", "dev"])
const admin = run("pnpm", ["-C", "apps/web-admin", "dev"])

function shutdown() { try { chainProc?.kill() } catch {} ; try { user?.kill() } catch {}; try { admin?.kill() } catch {} }
process.on("SIGINT", shutdown); process.on("SIGTERM", shutdown)
