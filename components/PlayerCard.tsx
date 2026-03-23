'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Player, getRoleBadgeClass, getAvatarUrl } from '@/lib/types'

function StatCounter({ value, label }: { value: number; label: string }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    let start = 0; const step = (value / 1200) * 16
    const timer = setInterval(() => {
      start += step
      if (start >= value) { setCount(value); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [value])
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--text)', fontFamily: 'Rajdhani, sans-serif', lineHeight: 1 }}>{count.toLocaleString()}</div>
      <div style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: 1, textTransform: 'uppercase', marginTop: 2 }}>{label}</div>
    </div>
  )
}

export default function PlayerCard({ player }: { player: Player }) {
  const [hovered, setHovered] = useState(false)
  const avatarUrl = player.avatar_url || getAvatarUrl(player.name)
  return (
    <Link href={`/players/${player.id}`} style={{ textDecoration: 'none' }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: hovered ? 'var(--bg3)' : 'var(--card)',
          border: `1px solid ${hovered ? 'var(--gold-glow)' : 'var(--border)'}`,
          borderRadius: 16, padding: '28px 22px', cursor: 'pointer',
          transform: hovered ? 'translateY(-6px) scale(1.02)' : 'translateY(0) scale(1)',
          transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
          boxShadow: hovered ? '0 20px 60px var(--shadow)' : '0 4px 20px var(--shadow)',
          position: 'relative', overflow: 'hidden',
        }}
      >
        <div style={{
          position: 'absolute', top: 14, right: 14,
          width: 30, height: 30, borderRadius: '50%',
          background: 'rgba(228,176,32,0.1)', border: '1px solid var(--gold-glow)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 12, fontWeight: 700, color: 'var(--gold)',
        }}>{player.jersey_number}</div>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
          <div style={{
            width: 70, height: 70, borderRadius: '50%',
            border: `2px solid ${hovered ? 'var(--gold)' : 'var(--border)'}`,
            overflow: 'hidden', background: 'var(--bg2)', transition: 'border-color 0.3s',
          }}>
            <img src={avatarUrl} alt={player.name} width={70} height={70} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>
        <div style={{ textAlign: 'center', marginBottom: 6 }}>
          <h3 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 22, letterSpacing: 2, color: 'var(--text)', margin: 0 }}>{player.name}</h3>
        </div>
        <div style={{ textAlign: 'center', marginBottom: 18 }}>
          <span className={getRoleBadgeClass(player.role)} style={{ padding: '3px 12px', borderRadius: 20, fontSize: 11, fontWeight: 600, letterSpacing: 1 }}>
            {player.role}
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, paddingTop: 14, borderTop: '1px solid var(--border)' }}>
          <StatCounter value={player.runs} label="Runs" />
          <StatCounter value={player.wickets} label="Wickets" />
          <StatCounter value={player.matches} label="Matches" />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--text)', fontFamily: 'Rajdhani, sans-serif', lineHeight: 1 }}>{player.strike_rate}</div>
            <div style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: 1, textTransform: 'uppercase', marginTop: 2 }}>SR</div>
          </div>
        </div>
        <div style={{ marginTop: 14, textAlign: 'center', opacity: hovered ? 1 : 0, transform: hovered ? 'translateY(0)' : 'translateY(4px)', transition: 'all 0.3s', fontSize: 12, color: 'var(--gold)', fontWeight: 600, letterSpacing: 1 }}>
          VIEW PROFILE →
        </div>
      </div>
    </Link>
  )
}
