import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { supabase } from '@/lib/supabase'
import { getRoleBadgeClass, getAvatarUrl } from '@/lib/types'

async function getData() {
  const { data } = await supabase.from('players').select('*')
  if (!data) return { players: [], stats: { players: 0, totalRuns: 0, totalWickets: 0 } }
  const stats = {
    players: data.length,
    totalRuns: data.reduce((s, p) => s + p.runs, 0),
    totalWickets: data.reduce((s, p) => s + p.wickets, 0),
  }
  return { players: data, stats }
}

export default async function HomePage() {
  const { players, stats } = await getData()

  const topRunners  = [...players].sort((a, b) => b.runs - a.runs).slice(0, 5)
  const topWickets  = [...players].sort((a, b) => b.wickets - a.wickets).slice(0, 5)
  const topCatches  = [...players].sort((a, b) => (b.catches ?? 0) - (a.catches ?? 0)).slice(0, 5)

  return (
    <>
      <Navbar />

      <style>{`
        body { background: var(--bg); }
        .page-bg {
          position: fixed; inset: 0; z-index: -1;
          background: radial-gradient(ellipse 80% 60% at 50% -10%, var(--gold-glow) 0%, transparent 55%), var(--bg);
          transition: background 0.35s;
        }
        .dot-bg {
          position: fixed; inset: 0; z-index: -1;
          background-image: radial-gradient(circle, var(--dot-color) 1px, transparent 1px);
          background-size: 32px 32px;
          mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 0%, transparent 100%);
        }
        /* hero */
        .hero { min-height:100vh; display:grid; grid-template-columns:1fr 1fr; align-items:center; max-width:1280px; margin:0 auto; padding:80px 44px 60px; gap:40px; }
        @media(max-width:768px){ .hero{ grid-template-columns:1fr; padding:80px 24px 40px; } }
        /* video wrapper */
        .vid-wrap {
          width:300px; height:360px; border-radius:20px; overflow:hidden;
          position:relative; z-index:2;
          animation: videoGlow 4s ease-in-out infinite;
          border:1px solid rgba(255,255,255,0.1);
        }
        [data-theme="light"] .vid-wrap { border-color:rgba(0,0,0,0.12); }
        /* leaderboard section */
        .lb-section { background: var(--section-bg); padding:80px 44px; transition:background .35s; }
        @media(max-width:768px){ .lb-section{ padding:60px 24px; } }
        .lb-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:24px; max-width:1280px; margin:0 auto; }
        @media(max-width:900px){ .lb-grid{ grid-template-columns:1fr; } }
        .lb-card {
          background:var(--bg3); border:1px solid var(--border);
          border-radius:16px; overflow:hidden;
          transition:background .35s,border-color .35s,transform .2s,box-shadow .2s;
        }
        .lb-card:hover { transform:translateY(-4px); box-shadow:0 16px 48px var(--shadow); }
        .lb-header { padding:20px 24px 14px; border-bottom:1px solid var(--border); display:flex; align-items:center; gap:10px; }
        .lb-icon { width:40px; height:40px; border-radius:10px; display:flex; align-items:center; justify-content:center; font-size:20px; }
        .lb-row { display:flex; align-items:center; gap:12px; padding:12px 20px; border-bottom:1px solid var(--border); transition:background .15s; }
        .lb-row:last-child { border-bottom:none; }
        .lb-row:hover { background:var(--card); }
        .rank { width:22px; text-align:center; font-family:'Bebas Neue',sans-serif; font-size:16px; color:var(--text3); flex-shrink:0; }
        .rank-1 { color:var(--gold); font-size:18px; }
        .rank-2 { color:#aaa; }
        .rank-3 { color:#cd7f32; }
        .lb-avatar { width:34px; height:34px; border-radius:50%; overflow:hidden; border:1px solid var(--border); flex-shrink:0; }
        .lb-name { font-size:15px; font-weight:600; color:var(--text); flex:1; }
        .lb-val { font-family:'Bebas Neue',sans-serif; font-size:22px; color:var(--gold); letter-spacing:1px; }
        /* feature strips */
        .features { max-width:1280px; margin:0 auto; padding:60px 44px; display:grid; grid-template-columns:repeat(4,1fr); gap:16px; }
        @media(max-width:900px){ .features{ grid-template-columns:1fr 1fr; } }
        @media(max-width:500px){ .features{ grid-template-columns:1fr; padding:40px 24px; } }
        .feat-card {
          background:var(--card); border:1px solid var(--border);
          border-radius:14px; padding:24px 20px;
          transition:all .25s;
        }
        .feat-card:hover { background:var(--bg3); border-color:var(--gold-glow); transform:translateY(-3px); }
        /* medals */
        .medal-1::after { content:'🥇'; margin-left:4px; }
        .medal-2::after { content:'🥈'; margin-left:4px; }
        .medal-3::after { content:'🥉'; margin-left:4px; }
      `}</style>

      <div className="page-bg" />
      <div className="dot-bg" />

      {/* ── HERO ── */}
      <section className="hero">

        {/* Left text */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '5px 14px', borderRadius: 20,
            background: 'rgba(228,176,32,0.1)', border: '1px solid var(--gold-glow)',
            fontSize: 11, fontWeight: 700, letterSpacing: 2, color: 'var(--gold)',
            textTransform: 'uppercase', marginBottom: 20,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--gold)', animation: 'blink 2s infinite' }} />
            Official Cricket Squad
          </div>

          <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(52px,6.5vw,86px)', letterSpacing: 4, lineHeight: 0.92, color: 'var(--text)', marginBottom: 4 }}>
            GARADI
          </h1>
          <h1 style={{
            fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(52px,6.5vw,86px)',
            letterSpacing: 4, lineHeight: 0.92, marginBottom: 22,
            background: 'linear-gradient(130deg, var(--text) 0%, var(--gold) 65%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>FRIENDS</h1>

          <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.65, maxWidth: 390, marginBottom: 30 }}>
            A brotherhood forged on the pitch. 11 warriors, one vision — play with heart, hustle, and honour every match day.
          </p>

          <div style={{ display: 'flex', gap: 0, marginBottom: 32 }}>
            {[
              { v: stats.players, l: 'Players' },
              { v: stats.totalRuns.toLocaleString(), l: 'Total Runs' },
              { v: stats.totalWickets, l: 'Wickets' },
            ].map((s, i) => (
              <div key={i} style={{ padding: i === 0 ? '0 24px 0 0' : '0 24px', borderLeft: i > 0 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 34, letterSpacing: 2, color: 'var(--gold)', lineHeight: 1 }}>{s.v}</div>
                <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: 2, textTransform: 'uppercase', marginTop: 2 }}>{s.l}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link href="/players" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '13px 28px', background: 'linear-gradient(135deg, var(--gold), var(--gold2))',
              color: '#000', textDecoration: 'none', borderRadius: 8,
              fontSize: 13, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase',
              boxShadow: '0 4px 24px var(--gold-glow)',
            }}>Meet The Squad →</Link>
            <Link href="/admin/login" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '13px 28px', background: 'transparent',
              color: 'var(--text2)', textDecoration: 'none', borderRadius: 8,
              fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase',
              border: '1px solid var(--border)',
            }}>Admin Panel</Link>
          </div>
        </div>

        {/* Right — video with matching bg */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', height: 500 }}>
          {/* Matching gradient bg blob behind video */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%,-50%)',
            width: 340, height: 400, borderRadius: '40%',
            background: 'radial-gradient(ellipse, rgba(228,176,32,0.12) 0%, transparent 70%)',
            filter: 'blur(30px)',
            pointerEvents: 'none',
          }} />
          {/* Rings */}
          <div style={{ position: 'absolute', top: '50%', left: '50%', width: 420, height: 420, borderRadius: '50%', border: '1px solid var(--gold-glow)', animation: 'ringPulse 4s ease-in-out infinite', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', top: '50%', left: '50%', width: 520, height: 520, borderRadius: '50%', border: '1px solid var(--border)', animation: 'ringPulse 4s 1.5s ease-in-out infinite', pointerEvents: 'none' }} />

          {/* Season badge */}
          <div style={{
            position: 'absolute', top: 28, right: 10, zIndex: 10,
            background: 'var(--gold)', color: '#000',
            fontFamily: 'Bebas Neue, sans-serif', fontSize: 12, letterSpacing: 2,
            padding: '5px 14px', borderRadius: 20,
            boxShadow: '0 4px 20px var(--gold-glow)',
          }}>SEASON 2026</div>

          {/* Video */}
          <div className="vid-wrap">
            <video src="/jersey-video.mp4" autoPlay loop muted playsInline
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div style={{
              position: 'absolute', inset: 0, borderRadius: 20,
              background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 40%, rgba(0,0,0,0.04) 100%)',
              pointerEvents: 'none',
            }} />
          </div>

          <div style={{
            position: 'absolute', bottom: 52, left: '50%', transform: 'translateX(-50%)',
            width: 200, height: 16,
            background: 'radial-gradient(ellipse, var(--shadow) 0%, transparent 70%)',
          }} />
        </div>
      </section>

      {/* ── FEATURE CARDS ── */}
      <div className="features">
        {[
          { icon: '🏏', title: 'Elite Batsmen',   desc: 'Power hitters and anchor batsmen who build match-winning innings.' },
          { icon: '🎯', title: 'Strike Bowlers',   desc: 'Pace, spin, and variation — our bowlers crack open any batting lineup.' },
          { icon: '🤲', title: 'Sharp Fielders',   desc: 'Lightning reflexes and safe hands that turn matches in the field.' },
          { icon: '🏆', title: 'Match Winners',    desc: 'Clutch performers who deliver when it matters most under pressure.' },
        ].map((f, i) => (
          <div key={i} className="feat-card">
            <div style={{ fontSize: 28, marginBottom: 12 }}>{f.icon}</div>
            <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 20, letterSpacing: 2, color: 'var(--text)', marginBottom: 8 }}>{f.title}</div>
            <div style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.6 }}>{f.desc}</div>
          </div>
        ))}
      </div>

      {/* ── LEADERBOARDS ── */}
      <section className="lb-section">
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div style={{
              display: 'inline-block', padding: '5px 14px', borderRadius: 20,
              background: 'rgba(228,176,32,0.1)', border: '1px solid var(--gold-glow)',
              fontSize: 11, letterSpacing: 3, color: 'var(--gold)', marginBottom: 14,
              textTransform: 'uppercase', fontWeight: 700,
            }}>Season 2026</div>
            <h2 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(36px,5vw,64px)', letterSpacing: 4, color: 'var(--text)', margin: 0 }}>
              LEADERBOARDS
            </h2>
            <p style={{ color: 'var(--text2)', fontSize: 15, marginTop: 10 }}>Top performers across all formats</p>
          </div>

          <div className="lb-grid">
            {[
              { title: 'Top Run Scorers', icon: '⚡', color: '#e4b020', data: topRunners, key: 'runs', label: 'Runs' },
              { title: 'Wicket Takers',  icon: '🎯', color: '#f87171', data: topWickets,  key: 'wickets', label: 'Wickets' },
              { title: 'Best Fielders',  icon: '🤲', color: '#4ade80', data: topCatches,  key: 'catches', label: 'Catches' },
            ].map((lb, li) => (
              <div key={li} className="lb-card">
                <div className="lb-header">
                  <div className="lb-icon" style={{ background: `${lb.color}18` }}>
                    <span style={{ fontSize: 20 }}>{lb.icon}</span>
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 20, letterSpacing: 2, color: 'var(--text)' }}>{lb.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: 1 }}>SEASON 2026</div>
                  </div>
                </div>
                {lb.data.map((p, ri) => (
                  <div key={p.id} className="lb-row" style={{ animation: `slideIn 0.4s ${ri * 0.07}s ease both` }}>
                    <div className={`rank rank-${ri + 1}`}>
                      {ri === 0 ? '🥇' : ri === 1 ? '🥈' : ri === 2 ? '🥉' : `#${ri + 1}`}
                    </div>
                    <img className="lb-avatar" src={p.avatar_url || getAvatarUrl(p.name)} alt={p.name} />
                    <div style={{ flex: 1 }}>
                      <div className="lb-name">{p.name}</div>
                      <span className={getRoleBadgeClass(p.role)} style={{ fontSize: 10, padding: '2px 8px', borderRadius: 10 }}>{p.role}</span>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div className="lb-val" style={{ color: lb.color }}>{(p[lb.key as keyof typeof p] as number).toLocaleString()}</div>
                      <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: 1 }}>{lb.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{
        borderTop: '1px solid var(--border)', background: 'var(--bg2)',
        padding: '20px 44px', transition: 'background .35s',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: 12,
      }}>
        <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 16, letterSpacing: 3, color: 'var(--gold)' }}>
          GARADI FRIENDS CC
        </div>
        <div style={{ fontSize: 12, color: 'var(--text3)', letterSpacing: 2 }}>
          ⚡ KARNATAKA, INDIA · SEASON 2026
        </div>
        <div style={{ fontSize: 12, color: 'var(--text3)' }}>
          <Link href="/players" style={{ color: 'var(--text3)', textDecoration: 'none', marginRight: 16 }}>Squad</Link>
          <Link href="/admin/login" style={{ color: 'var(--text3)', textDecoration: 'none' }}>Admin</Link>
        </div>
      </footer>
    </>
  )
}
