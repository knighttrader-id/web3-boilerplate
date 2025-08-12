'use client'
import Link from "next/link"
export default function ProjectCard({ id, title, description }:{ id:string, title:string, description:string }){
  return (
    <div style={{border:'1px solid #e5e7eb', borderRadius:12, padding:12}}>
      <h3 style={{fontWeight:600}}>{title}</h3>
      <p style={{opacity:.8}}>{description}</p>
      <Link href={`/projects/${id}`} style={{fontSize:14}}>View</Link>
    </div>
  )
}
