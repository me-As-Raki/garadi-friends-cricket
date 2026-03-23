'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from './ThemeProvider'

export default function Navbar() {
  const pathname = usePathname()
  const { dark, toggle } = useTheme()

  const links = [
    { href: '/', label: 'Home' },
    { href: '/players', label: 'Squad' },
    { href: '/admin/login', label: 'Admin' },
  ]

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      background: 'var(--nav-bg)', backdropFilter: 'blur(22px)',
      borderBottom: '1px solid var(--border)',
      transition: 'background 0.35s ease',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 44px', height: 58, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--text) 0%, #888 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 900, color: 'var(--bg)',
            fontFamily: 'Bebas Neue, sans-serif', letterSpacing: 1,
          }}>GF</div>
          <span style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 19, letterSpacing: 3, color: 'var(--text)' }}>
            Garadi Friends
          </span>
        </Link>

        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          {links.map(l => (
            <Link key={l.href} href={l.href} style={{
              textDecoration: 'none', padding: '6px 16px', borderRadius: 6,
              fontSize: 14, fontWeight: 600, letterSpacing: 1,
              color: pathname === l.href ? 'var(--bg)' : 'var(--text2)',
              background: pathname === l.href ? 'var(--gold)' : 'transparent',
              transition: 'all 0.2s',
            }}>{l.label}</Link>
          ))}

          {/* Theme toggle */}
          <button
            onClick={toggle}
            title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            style={{
              marginLeft: 8, width: 38, height: 22, borderRadius: 11,
              border: '1px solid var(--border)', cursor: 'pointer',
              background: dark ? 'rgba(228,176,32,0.15)' : 'rgba(0,0,0,0.08)',
              position: 'relative', transition: 'all 0.3s', flexShrink: 0,
            }}
          >
            <div style={{
              position: 'absolute', top: 2,
              left: dark ? 18 : 2,
              width: 16, height: 16, borderRadius: '50%',
              background: 'var(--gold)',
              transition: 'left 0.3s cubic-bezier(.4,0,.2,1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 9,
            }}>
              {dark ? '🌙' : '☀️'}
            </div>
          </button>
        </div>
      </div>
    </nav>
  )
}
