'use client'
import TxForm from "../../components/TxForm"

export default function NewTx() {
  return (
    <main style={{padding:24}}>
      <h2 style={{fontSize:20, fontWeight:600}}>New Transaction</h2>
      <TxForm />
    </main>
  )
}
