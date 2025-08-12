import { getChain } from "@template/blockchain"
export default async function Dashboard(){
  const chain = await getChain()
  const balance = await chain.getBalance("admin-demo")
  return (
    <main style={{padding:24}}>
      <h2 style={{fontSize:20, fontWeight:600}}>Admin Dashboard</h2>
      <p>Node (demo) balance: {balance}</p>
    </main>
  )
}
