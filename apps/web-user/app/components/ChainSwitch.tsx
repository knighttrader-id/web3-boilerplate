'use client'
import { useState, useEffect } from 'react'

export default function ChainSwitch(){
  const [val, setVal] = useState(process.env.NEXT_PUBLIC_CHAIN || 'evm')
  useEffect(()=>{},[val])
  return (
    <div style={{display:'flex', gap:8, alignItems:'center'}}>
      <label>Chain:</label>
      <select value={val} onChange={(e)=>setVal(e.target.value)}>
        <option value="evm">EVM (Polygon/Arbitrum/Optimism)</option>
        <option value="clarity">Clarity (Stacks)</option>
        <option value="move">Aptos (Move)</option>
        <option value="solana">Solana</option>
        <option value="sui">Sui</option>
      </select>
      <small style={{opacity:.7}}>Set via NEXT_PUBLIC_CHAIN in .env</small>
    </div>
  )
}
