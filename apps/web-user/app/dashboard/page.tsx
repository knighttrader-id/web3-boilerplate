import { getChain } from "@template/blockchain"

export default async function Dashboard() {
  const chain = await getChain()
  const balance = await chain.getBalance("demo-address")
  return (
    <main style={{padding:24}}>
      <h2 style={{fontSize:20, fontWeight:600}}>Dashboard</h2>
      <p>Your (demo) balance: {balance}</p>
    </main>
  )
}
