'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'

type Player = any

const TABS = [
  { key: 'runs', label: '🏏 Runs', color: '#e4b020', field: 'runs', suffix: '' },
  { key: 'wickets', label: '🎯 Wickets', color: '#f87171', field: 'wickets', suffix: '' },
  { key: 'catches', label: '🧤 Catches', color: '#60a5fa', field: 'catches', suffix: '' },
  { key: 'fifties', label: '⭐ Fifties', color: '#a78bfa', field: 'fifties', suffix: '' },
  { key: 'strike_rate', label: '⚡ Strike Rate', color: '#4ade80', field: 'strike_rate', suffix: '' },
]

function useCountUp(target: number, started: boolean) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!started) return
    let frame = 0
    const total = 60
    const step = () => {
      frame++
      const progress = frame / total
      const eased = 1 - Math.pow(1 - progress, 3)
      setVal(Math.round(target * eased))
      if (frame < total) requestAnimationFrame(step)
      else setVal(target)
    }
    requestAnimationFrame(step)
  }, [target, started])
  return val
}

function RankRow({ player, rank, maxVal, color, field, index, visible }: any) {
  const val = player[field] || 0
  const pct = maxVal > 0 ? (val / maxVal) * 100 : 0
  const animated = useCountUp(val, visible)

  return (
    <Link href={`/players/${player.id}`} style={{ textDecoration: 'none' }}>
      <div className="rank-row" style={{
        display: 'flex', alignItems: 'center', gap: 14,
        padding: '13px 10px',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        borderRadius: 8,
        transition: 'all 0.25s',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateX(0)' : 'translateX(20px)',
        transitionDelay: `${index * 0.06}s`,
        cursor: 'pointer',
      }}>
        {/* Rank number */}
        <div style={{
          width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: rank <= 3 ? `${color}22` : 'rgba(255,255,255,0.04)',
          border: `1px solid ${rank <= 3 ? color + '44' : 'rgba(255,255,255,0.08)'}`,
          fontFamily: 'Bebas Neue, sans-serif', fontSize: 13,
          color: rank <= 3 ? color : 'rgba(240,240,240,0.4)',
        }}>
          {rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : rank}
        </div>

        {/* Avatar */}
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          border: `1px solid ${rank === 1 ? color : 'rgba(255,255,255,0.1)'}`,
          overflow: 'hidden', background: '#111', flexShrink: 0,
        }}>
          <img
            src={player.avatar_url || `https://api.dicebear.com/8.x/initials/svg?seed=${player.name.toLowerCase()}&backgroundColor=111827&textColor=f0f0f0&fontSize=40&bold=true&radius=50`}
            alt={player.name} width={34} height={34}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Name + bar */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, alignItems: 'center' }}>
            <span style={{
              fontFamily: 'Rajdhani, sans-serif', fontSize: 15, fontWeight: 700,
              color: rank === 1 ? '#f0f0f0' : 'rgba(240,240,240,0.75)',
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>{player.name}</span>
            <span style={{
              fontFamily: 'Bebas Neue, sans-serif', fontSize: 18, letterSpacing: 1,
              color: rank <= 3 ? color : 'rgba(240,240,240,0.6)',
              flexShrink: 0, marginLeft: 8,
            }}>{animated.toLocaleString()}</span>
          </div>
          <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
            <div style={{
              height: '100%', borderRadius: 2,
              background: `linear-gradient(90deg, ${color}, ${color}bb)`,
              width: `${pct}%`,
              transition: visible ? `width 1.2s cubic-bezier(.4,0,.2,1) ${index * 0.06 + 0.3}s` : 'none',
            }} />
          </div>
          <div style={{ fontSize: 11, color: 'rgba(240,240,240,0.3)', marginTop: 3, fontFamily: 'Rajdhani, sans-serif', letterSpacing: 1 }}>
            {player.role} · {player.matches} matches
          </div>
        </div>
      </div>
    </Link>
  )
}

export default function RankingsSection({ players }: { players: Player[] }) {
  const [activeTab, setActiveTab] = useState('runs')
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const tab = TABS.find(t => t.key === activeTab)!
  const sorted = [...players]
    .filter(p => (p[tab.field] || 0) > 0)
    .sort((a, b) => (b[tab.field] || 0) - (a[tab.field] || 0))
  const maxVal = sorted[0]?.[tab.field] || 1

  // Top 3 podium from current tab
  const top3 = sorted.slice(0, 3)

  return (
    <section ref={ref} style={{ maxWidth: 1300, margin: '0 auto', padding: '80px 48px' }}>
      {/* Section header */}
      <div style={{ textAlign: 'center', marginBottom: 52 }}>
        <div style={{
          display: 'inline-block', padding: '5px 14px', borderRadius: 20,
          background: 'rgba(228,176,32,0.1)', border: '1px solid rgba(228,176,32,0.2)',
          fontSize: 11, fontWeight: 700, letterSpacing: 3, color: '#e4b020',
          textTransform: 'uppercase', marginBottom: 14, fontFamily: 'Rajdhani, sans-serif',
        }}>Season 2026 Stats</div>
        <h2 style={{
          fontFamily: 'Bebas Neue, sans-serif',
          fontSize: 'clamp(38px,4vw,58px)',
          letterSpacing: 4, color: '#f0f0f0', margin: 0,
        }}>PLAYER RANKINGS</h2>
        <p style={{ color: 'rgba(240,240,240,0.35)', fontSize: 15, marginTop: 10, fontFamily: 'Rajdhani, sans-serif' }}>
          Click a player to view full profile
        </p>
      </div>

      {/* Tab buttons */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 48, flexWrap: 'wrap' }}>
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => { setActiveTab(t.key); setVisible(false); setTimeout(() => setVisible(true), 50) }}
            style={{
              padding: '9px 20px', borderRadius: 24,
              cursor: 'pointer', fontSize: 12, fontWeight: 700, letterSpacing: 1,
              textTransform: 'uppercase', fontFamily: 'Rajdhani, sans-serif',
              transition: 'all 0.2s',
              background: activeTab === t.key ? t.color : 'rgba(255,255,255,0.05)',
              color: activeTab === t.key ? '#000' : 'rgba(240,240,240,0.45)',
              boxShadow: activeTab === t.key ? `0 4px 20px ${t.color}44` : 'none',
              border: activeTab === t.key ? 'none' : '1px solid rgba(255,255,255,0.08)',
            } as any}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, alignItems: 'start' }}>

        {/* LEFT — Leaderboard */}
        <div style={{
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: 20, padding: '24px 20px',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginBottom: 20, paddingBottom: 16,
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 22, letterSpacing: 3, color: '#f0f0f0' }}>
              LEADERBOARD
            </div>
            <div style={{
              padding: '4px 12px', borderRadius: 20,
              background: `${tab.color}22`, border: `1px solid ${tab.color}44`,
              fontSize: 11, color: tab.color, fontWeight: 700,
              letterSpacing: 1, fontFamily: 'Rajdhani, sans-serif',
            }}>
              {tab.label}
            </div>
          </div>

          {sorted.map((player, i) => (
            <RankRow
              key={player.id}
              player={player}
              rank={i + 1}
              maxVal={maxVal}
              color={tab.color}
              field={tab.field}
              index={i}
              visible={visible}
            />
          ))}
        </div>

        {/* RIGHT — Podium + stat cards */}
        <div>
          {/* Podium top 3 */}
          <div style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 20, padding: 28, marginBottom: 20,
          }}>
            <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 18, letterSpacing: 3, color: '#f0f0f0', marginBottom: 24, textAlign: 'center' }}>
              TOP 3 PODIUM
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 12 }}>
              {[top3[1], top3[0], top3[2]].map((p, podiumIdx) => {
                if (!p) return <div key={podiumIdx} style={{ width: 90 }} />
                const rank = podiumIdx === 1 ? 1 : podiumIdx === 0 ? 2 : 3
                const heights = [100, 130, 90]
                const medals = ['🥈', '🥇', '🥉']
                const colors = ['rgba(192,192,192,0.7)', tab.color, 'rgba(205,127,50,0.7)']
                return (
                  <Link key={p.id} href={`/players/${p.id}`} style={{ textDecoration: 'none', width: 90 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                      <div style={{ fontSize: 20 }}>{medals[podiumIdx]}</div>
                      <div style={{
                        width: 44, height: 44, borderRadius: '50%',
                        border: `2px solid ${colors[podiumIdx]}`,
                        overflow: 'hidden', background: '#111',
                      }}>
                        <img
                          src={p.avatar_url || `https://api.dicebear.com/8.x/initials/svg?seed=${p.name.toLowerCase()}&backgroundColor=111827&textColor=f0f0f0&fontSize=40&bold=true&radius=50`}
                          alt={p.name} width={44} height={44}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                      <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 12, fontWeight: 700, color: '#f0f0f0', textAlign: 'center' }}>{p.name}</div>
                      <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 20, color: colors[podiumIdx], letterSpacing: 1 }}>
                        {(p[tab.field] || 0).toLocaleString()}
                      </div>
                      {/* Podium block */}
                      <div style={{
                        width: '100%', height: heights[podiumIdx],
                        background: `linear-gradient(180deg, ${colors[podiumIdx]}33 0%, ${colors[podiumIdx]}11 100%)`,
                        border: `1px solid ${colors[podiumIdx]}44`,
                        borderRadius: '6px 6px 0 0',
                        transition: visible ? `height 1s cubic-bezier(.4,0,.2,1) ${podiumIdx * 0.1}s` : 'none',
                      }} />
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Stat cards 2x2 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { label: 'Total ' + tab.label.split(' ').slice(1).join(' '), value: sorted.reduce((s, p) => s + (p[tab.field] || 0), 0).toLocaleString(), icon: tab.label.split(' ')[0] },
              { label: 'Average per player', value: sorted.length > 0 ? (sorted.reduce((s, p) => s + (p[tab.field] || 0), 0) / sorted.length).toFixed(1) : '0', icon: '📊' },
              { label: 'Highest single', value: maxVal.toLocaleString(), icon: '🔝' },
              { label: 'Players in ranking', value: sorted.length, icon: '👥' },
            ].map((c, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: 14, padding: '18px 16px',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(12px)',
                transition: `all 0.6s ${0.2 + i * 0.08}s ease`,
              }}>
                <div style={{ fontSize: 20, marginBottom: 6 }}>{c.icon}</div>
                <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 26, color: tab.color, letterSpacing: 1 }}>{c.value}</div>
                <div style={{ fontSize: 11, color: 'rgba(240,240,240,0.3)', letterSpacing: 1, textTransform: 'uppercase', fontFamily: 'Rajdhani, sans-serif' }}>{c.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
