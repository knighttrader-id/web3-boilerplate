'use client'
import { useState } from "react"
import { createDonation } from "@template/domain/src/usecases/donations/createDonation"
import { getChain } from "@template/blockchain"

export default function TxForm(){
  const [projectId, setProjectId] = useState('p-001')
  const [amount, setAmount] = useState('1')
  const [status, setStatus] = useState('idle')

  return (
    <form onSubmit={async (e)=>{
      e.preventDefault()
      setStatus('pending')
      try {
        const chain = await getChain()
        const res = await createDonation(chain, { projectId, amount })
        setStatus(`sent: ${res.txid}`)
      } catch (e:any) {
        setStatus('error')
      }
    }} style={{display:'grid', gap:8, maxWidth:360}}>
      <label>Project ID
        <input value={projectId} onChange={(e)=>setProjectId(e.target.value)} style={{width:'100%'}} />
      </label>
      <label>Amount
        <input value={amount} onChange={(e)=>setAmount(e.target.value)} style={{width:'100%'}} />
      </label>
      <button type="submit" style={{padding:'8px 12px', border:'1px solid #ddd', borderRadius:8}}>Send</button>
      <small>{status}</small>
    </form>
  )
}
