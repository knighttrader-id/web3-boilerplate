import ProjectCard from "../components/ProjectCard"

export default function Projects() {
  return (
    <main style={{padding:24}}>
      <h2 style={{fontSize:20, fontWeight:600}}>Projects</h2>
      <div style={{display:'grid', gap:12, gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', marginTop:12}}>
        <ProjectCard id="p-001" title="Clean Water" description="Build wells for rural area." />
        <ProjectCard id="p-002" title="Education Fund" description="Scholarship for students." />
      </div>
    </main>
  )
}
