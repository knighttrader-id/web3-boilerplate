import Link from "next/link"
export default function Page(){
  return (
    <main style={{padding:24}}>
      <h1 style={{fontSize:24, fontWeight:600}}>Daniel's Setup — Admin</h1>
      <ul style={{marginTop:12}}>
        <li><Link href="/dashboard">Dashboard</Link></li>
        <li><Link href="/projects">Projects</Link></li>
        <li><Link href="/attestations">Attestations</Link></li>
      </ul>
    </main>
  )
}
