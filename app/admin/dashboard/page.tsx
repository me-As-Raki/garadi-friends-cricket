'use client'
import { useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Player, ROLES, getAvatarUrl, getRoleBadgeClass } from '@/lib/types'

type FormData = {
  name: string; role: string; jersey_number: string;
  matches: string; runs: string; wickets: string;
  strike_rate: string; average: string; description: string; avatar_url: string;
}

const empty: FormData = { name:'', role:'Batsman', jersey_number:'', matches:'', runs:'', wickets:'', strike_rate:'', average:'', description:'', avatar_url:'' }

function Toast({ msg, type }: { msg: string; type: 'ok'|'err' }) {
  return (
    <div style={{
      position:'fixed', bottom:24, right:24, zIndex:999,
      padding:'14px 20px', borderRadius:10,
      background: type==='ok' ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)',
      border: `1px solid ${type==='ok' ? 'rgba(34,197,94,0.4)' : 'rgba(239,68,68,0.4)'}`,
      color: type==='ok' ? '#4ade80' : '#f87171',
      fontSize:14, fontWeight:600, maxWidth:340,
      backdropFilter:'blur(12px)',
    }}>{msg}</div>
  )
}

function Modal({ title, children, onClose }: { title:string; children:React.ReactNode; onClose:()=>void }) {
  return (
    <div style={{
      position:'fixed', inset:0, zIndex:100,
      background:'rgba(0,0,0,0.8)', backdropFilter:'blur(8px)',
      display:'flex', alignItems:'center', justifyContent:'center', padding:20,
    }} onClick={onClose}>
      <div style={{
        background:'#0d0d10', border:'1px solid rgba(255,255,255,0.1)',
        borderRadius:16, padding:36, width:'100%', maxWidth:520,
        maxHeight:'90vh', overflowY:'auto',
      }} onClick={e=>e.stopPropagation()}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:28 }}>
          <h2 style={{ fontFamily:'Bebas Neue,sans-serif', fontSize:28, letterSpacing:3, margin:0 }}>{title}</h2>
          <button onClick={onClose} style={{ background:'none', border:'none', color:'#888', fontSize:22, cursor:'pointer' }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}

function PlayerForm({ initial, onSave, onCancel, loading }: {
  initial: FormData; onSave:(d:FormData)=>void; onCancel:()=>void; loading:boolean
}) {
  const [form, setForm] = useState(initial)
  const set = (k: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>) =>
    setForm(f => ({...f, [k]: e.target.value}))

  const inp = {
    padding:'10px 14px', background:'rgba(255,255,255,0.05)',
    border:'1px solid rgba(255,255,255,0.1)', borderRadius:8,
    color:'#f0f0f0', fontSize:15, outline:'none', width:'100%',
    fontFamily:'Rajdhani,sans-serif', boxSizing:'border-box' as const,
  }
  const lbl = { display:'block' as const, fontSize:11, letterSpacing:2, color:'rgba(240,240,240,0.4)', marginBottom:6, textTransform:'uppercase' as const }

  const grid2 = { display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }

  return (
    <div>
      <div style={{ marginBottom:14 }}>
        <label style={lbl}>Name</label>
        <input style={inp} value={form.name} onChange={set('name')} required />
      </div>
      <div style={{ marginBottom:14 }}>
        <label style={lbl}>Role</label>
        <select style={{...inp, cursor:'pointer'}} value={form.role} onChange={set('role')}>
          {ROLES.map(r => <option key={r} value={r} style={{background:'#111'}}>{r}</option>)}
        </select>
      </div>
      <div style={{...grid2, marginBottom:14}}>
        <div><label style={lbl}>Jersey #</label><input style={inp} type="number" value={form.jersey_number} onChange={set('jersey_number')} /></div>
        <div><label style={lbl}>Matches</label><input style={inp} type="number" value={form.matches} onChange={set('matches')} /></div>
      </div>
      <div style={{...grid2, marginBottom:14}}>
        <div><label style={lbl}>Runs</label><input style={inp} type="number" value={form.runs} onChange={set('runs')} /></div>
        <div><label style={lbl}>Wickets</label><input style={inp} type="number" value={form.wickets} onChange={set('wickets')} /></div>
      </div>
      <div style={{...grid2, marginBottom:14}}>
        <div><label style={lbl}>Strike Rate</label><input style={inp} type="number" step="0.1" value={form.strike_rate} onChange={set('strike_rate')} /></div>
        <div><label style={lbl}>Average</label><input style={inp} type="number" step="0.1" value={form.average} onChange={set('average')} /></div>
      </div>
      <div style={{ marginBottom:14 }}>
        <label style={lbl}>Avatar URL (optional)</label>
        <input style={inp} value={form.avatar_url} onChange={set('avatar_url')} placeholder="https://..." />
      </div>
      <div style={{ marginBottom:24 }}>
        <label style={lbl}>Description</label>
        <textarea style={{...inp, resize:'vertical', minHeight:80}} value={form.description} onChange={set('description')} />
      </div>
      <div style={{ display:'flex', gap:12 }}>
        <button onClick={onCancel} style={{
          flex:1, padding:'12px', background:'transparent',
          border:'1px solid rgba(255,255,255,0.12)', borderRadius:8,
          color:'rgba(240,240,240,0.6)', fontSize:14, cursor:'pointer', fontFamily:'Rajdhani,sans-serif',
        }}>CANCEL</button>
        <button onClick={() => onSave(form)} disabled={loading} style={{
          flex:2, padding:'12px',
          background:'linear-gradient(135deg,#e4b020,#c9940f)',
          border:'none', borderRadius:8,
          color:'#000', fontSize:14, fontWeight:700,
          cursor: loading ? 'not-allowed':'pointer',
          fontFamily:'Rajdhani,sans-serif', letterSpacing:1,
        }}>{loading ? 'SAVING...' : 'SAVE PLAYER'}</button>
      </div>
    </div>
  )
}

export default function AdminDashboard() {
  const router = useRouter()
  const [players, setPlayers] = useState<Player[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<null|'add'|'edit'|'delete'>(null)
  const [selected, setSelected] = useState<Player|null>(null)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<{msg:string;type:'ok'|'err'}|null>(null)

  const showToast = (msg:string, type:'ok'|'err'='ok') => {
    setToast({msg,type})
    setTimeout(()=>setToast(null), 3000)
  }

  const load = useCallback(async () => {
    const { data, error } = await supabase.from('players').select('*').order('jersey_number')
    if (error) { router.push('/admin/login'); return }
    setPlayers(data || [])
    setLoading(false)
  }, [router])

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) { router.push('/admin/login'); return }
      load()
    })
  }, [load, router])

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/admin/login')
  }

  async function handleAdd(form: FormData) {
    setSaving(true)
    const { error } = await supabase.from('players').insert({
      name: form.name, role: form.role,
      jersey_number: parseInt(form.jersey_number)||0,
      matches: parseInt(form.matches)||0,
      runs: parseInt(form.runs)||0,
      wickets: parseInt(form.wickets)||0,
      strike_rate: parseFloat(form.strike_rate)||0,
      average: parseFloat(form.average)||0,
      description: form.description,
      avatar_url: form.avatar_url||null,
    })
    setSaving(false)
    if (error) { showToast(error.message,'err'); return }
    showToast('Player added!'); setModal(null); load()
  }

  async function handleEdit(form: FormData) {
    if (!selected) return
    setSaving(true)
    const { error } = await supabase.from('players').update({
      name: form.name, role: form.role,
      jersey_number: parseInt(form.jersey_number)||0,
      matches: parseInt(form.matches)||0,
      runs: parseInt(form.runs)||0,
      wickets: parseInt(form.wickets)||0,
      strike_rate: parseFloat(form.strike_rate)||0,
      average: parseFloat(form.average)||0,
      description: form.description,
      avatar_url: form.avatar_url||null,
    }).eq('id', selected.id)
    setSaving(false)
    if (error) { showToast(error.message,'err'); return }
    showToast('Player updated!'); setModal(null); setSelected(null); load()
  }

  async function handleDelete() {
    if (!selected) return
    setSaving(true)
    const { error } = await supabase.from('players').delete().eq('id', selected.id)
    setSaving(false)
    if (error) { showToast(error.message,'err'); return }
    showToast('Player removed'); setModal(null); setSelected(null); load()
  }

  const totalRuns = players.reduce((s,p)=>s+p.runs,0)
  const totalWickets = players.reduce((s,p)=>s+p.wickets,0)
  const topScorer = players.sort((a,b)=>b.runs-a.runs)[0]

  if (loading) return (
    <div style={{ height:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'#060608', color:'rgba(240,240,240,0.3)', letterSpacing:3 }}>
      LOADING DASHBOARD...
    </div>
  )

  return (
    <div style={{ minHeight:'100vh', background:'#060608', color:'#f0f0f0' }}>
      {/* Sidebar */}
      <div style={{
        position:'fixed', left:0, top:0, bottom:0, width:220,
        background:'rgba(255,255,255,0.02)', borderRight:'1px solid rgba(255,255,255,0.06)',
        display:'flex', flexDirection:'column', padding:'24px 16px',
        zIndex:40,
      }}>
        <div style={{ marginBottom:36 }}>
          <div style={{
            fontFamily:'Bebas Neue,sans-serif', fontSize:20, letterSpacing:3, color:'#e4b020',
          }}>GARADI FRIENDS</div>
          <div style={{ fontSize:12, color:'rgba(240,240,240,0.3)', letterSpacing:2, marginTop:2 }}>ADMIN PANEL</div>
        </div>

        {[
          { icon:'🏠', label:'Home', href:'/' },
          { icon:'👥', label:'Squad', href:'/players' },
        ].map(l => (
          <a key={l.href} href={l.href} style={{
            display:'flex', alignItems:'center', gap:10, padding:'10px 12px',
            borderRadius:8, color:'rgba(240,240,240,0.5)', textDecoration:'none',
            fontSize:14, fontWeight:600, letterSpacing:1, marginBottom:4,
          }}>{l.icon} {l.label}</a>
        ))}

        <div style={{ marginTop:'auto' }}>
          <button onClick={handleLogout} style={{
            width:'100%', padding:'10px 12px', background:'rgba(239,68,68,0.1)',
            border:'1px solid rgba(239,68,68,0.2)', borderRadius:8,
            color:'#f87171', fontSize:13, cursor:'pointer', fontFamily:'Rajdhani,sans-serif',
          }}>
            🚪 LOGOUT
          </button>
        </div>
      </div>

      {/* Main */}
      <div style={{ marginLeft:220, padding:'36px 40px' }}>
        {/* Header */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:36 }}>
          <div>
            <h1 style={{ fontFamily:'Bebas Neue,sans-serif', fontSize:40, letterSpacing:3, margin:0 }}>DASHBOARD</h1>
            <p style={{ color:'rgba(240,240,240,0.4)', fontSize:14, margin:'4px 0 0' }}>Manage your cricket squad</p>
          </div>
          <button onClick={() => setModal('add')} style={{
            padding:'12px 28px', background:'linear-gradient(135deg,#e4b020,#c9940f)',
            border:'none', borderRadius:8, color:'#000',
            fontSize:14, fontWeight:700, cursor:'pointer',
            fontFamily:'Rajdhani,sans-serif', letterSpacing:2,
          }}>+ ADD PLAYER</button>
        </div>

        {/* Stats cards */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16, marginBottom:36 }}>
          {[
            { label:'Total Players', value: players.length, icon:'👥', color:'#60a5fa' },
            { label:'Total Runs', value: totalRuns.toLocaleString(), icon:'⚡', color:'#e4b020' },
            { label:'Total Wickets', value: totalWickets, icon:'🎯', color:'#f87171' },
            { label:'Top Scorer', value: topScorer?.name||'-', icon:'🏆', color:'#4ade80' },
          ].map((s,i) => (
            <div key={i} style={{
              background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)',
              borderRadius:12, padding:'20px 22px',
            }}>
              <div style={{ fontSize:24, marginBottom:8 }}>{s.icon}</div>
              <div style={{ fontFamily:'Bebas Neue,sans-serif', fontSize:28, color:s.color, letterSpacing:1 }}>{s.value}</div>
              <div style={{ fontSize:12, color:'rgba(240,240,240,0.35)', letterSpacing:1, textTransform:'uppercase', marginTop:4 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Players table */}
        <div style={{
          background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.07)',
          borderRadius:14, overflow:'hidden',
        }}>
          <div style={{ padding:'20px 24px', borderBottom:'1px solid rgba(255,255,255,0.06)', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <span style={{ fontFamily:'Bebas Neue,sans-serif', fontSize:20, letterSpacing:2 }}>ALL PLAYERS</span>
            <span style={{ fontSize:13, color:'rgba(240,240,240,0.35)' }}>{players.length} total</span>
          </div>

          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr style={{ borderBottom:'1px solid rgba(255,255,255,0.05)' }}>
                {['#','Player','Role','Matches','Runs','Wickets','SR','Actions'].map(h => (
                  <th key={h} style={{
                    padding:'12px 16px', textAlign:'left',
                    fontSize:11, letterSpacing:2, color:'rgba(240,240,240,0.3)',
                    textTransform:'uppercase', fontWeight:600,
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {players.map((p, i) => (
                <tr key={p.id} style={{
                  borderBottom:'1px solid rgba(255,255,255,0.04)',
                  transition:'background 0.2s',
                }}>
                  <td style={{ padding:'14px 16px', fontSize:14, color:'rgba(240,240,240,0.4)' }}>{p.jersey_number}</td>
                  <td style={{ padding:'14px 16px' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <img src={p.avatar_url||getAvatarUrl(p.name)} alt={p.name} width={32} height={32}
                        style={{ borderRadius:'50%', border:'1px solid rgba(255,255,255,0.1)' }} />
                      <span style={{ fontWeight:600, fontSize:15 }}>{p.name}</span>
                    </div>
                  </td>
                  <td style={{ padding:'14px 16px' }}>
                    <span className={getRoleBadgeClass(p.role)} style={{ padding:'3px 10px', borderRadius:12, fontSize:12, fontWeight:600 }}>
                      {p.role}
                    </span>
                  </td>
                  <td style={{ padding:'14px 16px', fontSize:14, color:'rgba(240,240,240,0.7)' }}>{p.matches}</td>
                  <td style={{ padding:'14px 16px', fontSize:14, fontWeight:600, color:'#e4b020' }}>{p.runs.toLocaleString()}</td>
                  <td style={{ padding:'14px 16px', fontSize:14, color:'rgba(240,240,240,0.7)' }}>{p.wickets}</td>
                  <td style={{ padding:'14px 16px', fontSize:14, color:'rgba(240,240,240,0.7)' }}>{p.strike_rate}</td>
                  <td style={{ padding:'14px 16px' }}>
                    <div style={{ display:'flex', gap:8 }}>
                      <button onClick={() => { setSelected(p); setModal('edit') }} style={{
                        padding:'6px 14px', background:'rgba(228,176,32,0.1)',
                        border:'1px solid rgba(228,176,32,0.25)', borderRadius:6,
                        color:'#e4b020', fontSize:12, cursor:'pointer', fontFamily:'Rajdhani,sans-serif',
                      }}>EDIT</button>
                      <button onClick={() => { setSelected(p); setModal('delete') }} style={{
                        padding:'6px 14px', background:'rgba(239,68,68,0.1)',
                        border:'1px solid rgba(239,68,68,0.25)', borderRadius:6,
                        color:'#f87171', fontSize:12, cursor:'pointer', fontFamily:'Rajdhani,sans-serif',
                      }}>DEL</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add modal */}
      {modal==='add' && (
        <Modal title="ADD PLAYER" onClose={()=>setModal(null)}>
          <PlayerForm initial={empty} onSave={handleAdd} onCancel={()=>setModal(null)} loading={saving} />
        </Modal>
      )}

      {/* Edit modal */}
      {modal==='edit' && selected && (
        <Modal title="EDIT PLAYER" onClose={()=>{setModal(null);setSelected(null)}}>
          <PlayerForm
            initial={{
              name:selected.name, role:selected.role,
              jersey_number:String(selected.jersey_number),
              matches:String(selected.matches), runs:String(selected.runs),
              wickets:String(selected.wickets), strike_rate:String(selected.strike_rate),
              average:String(selected.average), description:selected.description||'',
              avatar_url:selected.avatar_url||'',
            }}
            onSave={handleEdit} onCancel={()=>{setModal(null);setSelected(null)}} loading={saving}
          />
        </Modal>
      )}

      {/* Delete confirm */}
      {modal==='delete' && selected && (
        <Modal title="CONFIRM DELETE" onClose={()=>{setModal(null);setSelected(null)}}>
          <p style={{ color:'rgba(240,240,240,0.5)', marginBottom:28, fontSize:16 }}>
            Are you sure you want to remove <strong style={{color:'#f0f0f0'}}>{selected.name}</strong> from the squad?
          </p>
          <div style={{ display:'flex', gap:12 }}>
            <button onClick={()=>{setModal(null);setSelected(null)}} style={{
              flex:1, padding:'12px', background:'transparent',
              border:'1px solid rgba(255,255,255,0.12)', borderRadius:8,
              color:'rgba(240,240,240,0.6)', fontSize:14, cursor:'pointer', fontFamily:'Rajdhani,sans-serif',
            }}>CANCEL</button>
            <button onClick={handleDelete} disabled={saving} style={{
              flex:1, padding:'12px', background:'rgba(239,68,68,0.8)',
              border:'none', borderRadius:8, color:'#fff', fontSize:14,
              fontWeight:700, cursor:'pointer', fontFamily:'Rajdhani,sans-serif',
            }}>{saving?'DELETING...':'DELETE'}</button>
          </div>
        </Modal>
      )}

      {toast && <Toast msg={toast.msg} type={toast.type} />}
    </div>
  )
}
