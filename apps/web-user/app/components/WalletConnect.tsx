'use client'
export default function WalletConnect({ onStatus }:{ onStatus: (s:string)=>void }){
  return (
    <button onClick={()=>onStatus('connected')} style={{padding:'8px 12px', border:'1px solid #ddd', borderRadius:8}}>
      Connect Wallet (placeholder)
    </button>
  )
}
