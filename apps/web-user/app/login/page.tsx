'use client'
import { useState } from "react"
import ChainSwitch from "../../components/ChainSwitch"
import WalletConnect from "../../components/WalletConnect"

export default function Login() {
  const [status, setStatus] = useState("logged-out")
  return (
    <main style={{padding:24}}>
      <h2 style={{fontSize:20, fontWeight:600}}>Login</h2>
      <ChainSwitch />
      <div style={{marginTop:16}}><WalletConnect onStatus={setStatus} /></div>
      <p>Status: {status}</p>
    </main>
  )
}
