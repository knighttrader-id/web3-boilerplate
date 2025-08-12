import Link from "next/link"

export default function Home() {
  return (
    <main style={{padding:24}}>
      <h1 style={{fontSize:24, fontWeight:600}}>Daniel's Setup — User</h1>
      <p>Chain-agnostic demo UI.</p>
      <ul style={{marginTop:12}}>
        <li><Link href="/login">Login</Link></li>
        <li><Link href="/dashboard">Dashboard</Link></li>
        <li><Link href="/projects">Projects</Link></li>
        <li><Link href="/transactions/new">New Transaction</Link></li>
      </ul>
    </main>
  )
}
