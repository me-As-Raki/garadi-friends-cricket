import { notFound } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { supabase } from '@/lib/supabase'
import { getRoleBadgeClass, getAvatarUrl } from '@/lib/types'

export default async function PlayerDetailPage({ params }: { params: { id: string } }) {
  const { data: p } = await supabase.from('players').select('*').eq('id', params.id).single()
  if (!p) return notFound()
  const av = p.avatar_url || getAvatarUrl(p.name)
  const statItems = [
    { icon:'🏏', label:'Matches', value: p.matches },
    { icon:'⚡', label:'Runs',    value: p.runs.toLocaleString() },
    { icon:'🎯', label:'Wickets', value: p.wickets },
    { icon:'💥', label:'Strike Rate', value: p.strike_rate },
    { icon:'📊', label:'Average', value: p.average },
    { icon:'🤲', label:'Catches', value: p.catches ?? 0 },
    { icon:'👕', label:'Jersey',  value: `#${p.jersey_number}` },
    { icon:'🎮', label:'Matches Played', value: p.matches },
  ]
  return (
    <>
      <Navbar />
      <style>{`body{background:var(--bg)}`}</style>
      <div style={{ paddingTop: 80, maxWidth: 900, margin: '0 auto', padding: '96px 32px 60px' }}>
        <Link href="/players" style={{ display:'inline-flex', alignItems:'center', gap:8, color:'var(--text2)', textDecoration:'none', fontSize:13, letterSpacing:1, marginBottom:36 }}>← Back to Squad</Link>
        <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:20, overflow:'hidden' }}>
          <div style={{ height:160, background:'linear-gradient(135deg, var(--bg2) 0%, var(--bg3) 100%)', position:'relative', borderBottom:'1px solid var(--border)' }}>
            <div style={{ position:'absolute', inset:0, backgroundImage:'repeating-linear-gradient(45deg,transparent,transparent 20px,rgba(228,176,32,0.02) 20px,rgba(228,176,32,0.02) 40px)' }} />
            <div style={{ position:'absolute', right:44, top:'50%', transform:'translateY(-50%)', fontFamily:'Bebas Neue,sans-serif', fontSize:110, color:'var(--gold-glow)', lineHeight:1, userSelect:'none', letterSpacing:-4 }}>{p.jersey_number}</div>
          </div>
          <div style={{ padding:'0 40px 40px', marginTop:-50, position:'relative' }}>
            <div style={{ display:'flex', alignItems:'flex-end', gap:20, marginBottom:24, flexWrap:'wrap' }}>
              <div style={{ width:96, height:96, borderRadius:'50%', border:'3px solid var(--gold)', overflow:'hidden', background:'var(--bg2)', flexShrink:0 }}>
                <img src={av} alt={p.name} width={96} height={96} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
              </div>
              <div style={{ paddingBottom:6 }}>
                <h1 style={{ fontFamily:'Bebas Neue,sans-serif', fontSize:46, letterSpacing:3, margin:0, lineHeight:1, color:'var(--text)' }}>{p.name}</h1>
                <span className={getRoleBadgeClass(p.role)} style={{ padding:'4px 14px', borderRadius:20, fontSize:12, fontWeight:600, letterSpacing:1, display:'inline-block', marginTop:8 }}>{p.role}</span>
              </div>
            </div>
            {p.description && <p style={{ fontSize:16, color:'var(--text2)', lineHeight:1.7, marginBottom:28, maxWidth:600 }}>{p.description}</p>}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(130px,1fr))', gap:14 }}>
              {statItems.map((s, i) => (
                <div key={i} style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:12, padding:'18px 14px', textAlign:'center' }}>
                  <div style={{ fontSize:20, marginBottom:6 }}>{s.icon}</div>
                  <div style={{ fontFamily:'Bebas Neue,sans-serif', fontSize:26, letterSpacing:1, color:'var(--gold)', lineHeight:1 }}>{s.value}</div>
                  <div style={{ fontSize:11, color:'var(--text3)', letterSpacing:1, textTransform:'uppercase', marginTop:4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
