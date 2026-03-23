'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function AdminLogin() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setError('')
    const { error: err } = await supabase.auth.signInWithPassword({ email, password })
    if (err) { setError(err.message); setLoading(false) }
    else router.push('/admin/dashboard')
  }

  return (
    <>
      <style>{`body{background:var(--bg)}`}</style>
      <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:20, background:'var(--bg)' }}>
        <div style={{ width:'100%', maxWidth:420, background:'var(--card)', border:'1px solid var(--border)', borderRadius:20, padding:48 }}>
          <div style={{ textAlign:'center', marginBottom:36 }}>
            <div style={{ width:52, height:52, borderRadius:'50%', background:'linear-gradient(135deg,var(--gold),var(--gold2))', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 14px', fontSize:18, fontWeight:900, color:'#000', fontFamily:'Bebas Neue,sans-serif' }}>GF</div>
            <h1 style={{ fontFamily:'Bebas Neue,sans-serif', fontSize:28, letterSpacing:4, color:'var(--text)', margin:0 }}>ADMIN PANEL</h1>
            <p style={{ color:'var(--text3)', fontSize:13, marginTop:6 }}>Garadi Friends Cricket</p>
          </div>
          <form onSubmit={handleLogin}>
            {['Email', 'Password'].map((lbl, i) => (
              <div key={lbl} style={{ marginBottom:16 }}>
                <label style={{ display:'block', fontSize:11, letterSpacing:2, color:'var(--text2)', marginBottom:7, textTransform:'uppercase' }}>{lbl}</label>
                <input type={i===1?'password':'email'} required
                  value={i===0?email:password} onChange={e => i===0?setEmail(e.target.value):setPassword(e.target.value)}
                  style={{ width:'100%', padding:'11px 14px', background:'var(--bg2)', border:'1px solid var(--border)', borderRadius:8, color:'var(--text)', fontSize:15, outline:'none', fontFamily:'Rajdhani,sans-serif', boxSizing:'border-box' }} />
              </div>
            ))}
            {error && <div style={{ padding:'9px 12px', borderRadius:8, marginBottom:16, marginTop:4, background:'rgba(239,68,68,0.1)', border:'1px solid rgba(239,68,68,0.25)', color:'#f87171', fontSize:13 }}>{error}</div>}
            <button type="submit" disabled={loading} style={{ width:'100%', padding:13, background:`linear-gradient(135deg,var(--gold),var(--gold2))`, color:'#000', border:'none', borderRadius:8, fontSize:14, fontWeight:700, letterSpacing:2, textTransform:'uppercase', cursor:loading?'not-allowed':'pointer', fontFamily:'Rajdhani,sans-serif', marginTop:8, opacity:loading?.6:1 }}>
              {loading?'LOGGING IN...':'LOGIN'}
            </button>
          </form>
        </div>
      </div>
    </>
  )
}
