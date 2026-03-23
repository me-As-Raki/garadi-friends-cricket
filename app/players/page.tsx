'use client'
import { useEffect, useState } from 'react'
import Navbar from '@/components/Navbar'
import PlayerCard from '@/components/PlayerCard'
import { supabase } from '@/lib/supabase'
import { Player } from '@/lib/types'

const ROLES = ['All', 'Batsman', 'Bowler', 'All-Rounder', 'Wicket-Keeper']
const SORTS = [{ value: 'name', label: 'Name' }, { value: 'runs', label: 'Runs' }, { value: 'wickets', label: 'Wickets' }, { value: 'matches', label: 'Matches' }, { value: 'strike_rate', label: 'Strike Rate' }]

export default function PlayersPage() {
  const [players, setPlayers] = useState<Player[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [role, setRole] = useState('All')
  const [sort, setSort] = useState('name')

  useEffect(() => {
    supabase.from('players').select('*').then(({ data }) => {
      if (data) setPlayers(data)
      setLoading(false)
    })
  }, [])

  const filtered = players
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()) && (role === 'All' || p.role === role))
    .sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : (b[sort as keyof Player] as number) - (a[sort as keyof Player] as number))

  return (
    <>
      <Navbar />
      <style>{`body{background:var(--bg)}`}</style>
      <div style={{ paddingTop: 80, maxWidth: 1280, margin: '0 auto', padding: '96px 44px 60px' }}>
        <div style={{ textAlign: 'center', marginBottom: 44 }}>
          <div style={{ display:'inline-block', padding:'5px 14px', borderRadius:20, background:'rgba(228,176,32,0.1)', border:'1px solid var(--gold-glow)', fontSize:11, letterSpacing:3, color:'var(--gold)', marginBottom:14, textTransform:'uppercase', fontWeight:700 }}>The Warriors</div>
          <h1 style={{ fontFamily:'Bebas Neue,sans-serif', fontSize:'clamp(44px,6vw,78px)', letterSpacing:4, color:'var(--text)', margin:0 }}>OUR SQUAD</h1>
          <p style={{ color:'var(--text2)', fontSize:15, marginTop:10 }}>{players.length} players · Garadi Friends Cricket Club</p>
        </div>
        <div style={{ display:'flex', gap:14, marginBottom:32, flexWrap:'wrap', alignItems:'center', background:'var(--card)', borderRadius:12, padding:18, border:'1px solid var(--border)' }}>
          <input placeholder="Search player..." value={search} onChange={e => setSearch(e.target.value)}
            style={{ flex:1, minWidth:160, padding:'10px 16px', background:'var(--bg2)', border:'1px solid var(--border)', borderRadius:8, color:'var(--text)', fontSize:14, outline:'none', fontFamily:'Rajdhani,sans-serif' }} />
          <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
            {ROLES.map(r => (
              <button key={r} onClick={() => setRole(r)} style={{ padding:'6px 14px', borderRadius:20, border:'none', cursor:'pointer', fontSize:12, fontWeight:600, background:role===r?'var(--gold)':'var(--card)', color:role===r?'#000':'var(--text2)', transition:'all .2s', fontFamily:'Rajdhani,sans-serif' }}>{r}</button>
            ))}
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)}
            style={{ padding:'10px 14px', background:'var(--bg2)', border:'1px solid var(--border)', borderRadius:8, color:'var(--text)', fontSize:13, outline:'none', cursor:'pointer', fontFamily:'Rajdhani,sans-serif' }}>
            {SORTS.map(o => <option key={o.value} value={o.value} style={{ background:'var(--bg)' }}>Sort: {o.label}</option>)}
          </select>
        </div>
        {loading ? (
          <div style={{ textAlign:'center', padding:80, color:'var(--text3)', letterSpacing:3 }}>LOADING SQUAD...</div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign:'center', padding:80, color:'var(--text3)', letterSpacing:2 }}>No players found</div>
        ) : (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(230px,1fr))', gap:18 }}>
            {filtered.map((p, i) => (
              <div key={p.id} style={{ animation:`fadeUp 0.4s ${i*0.05}s ease both` }}>
                <PlayerCard player={p} />
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
