import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{
      minHeight:'100vh', display:'flex', flexDirection:'column',
      alignItems:'center', justifyContent:'center',
      background:'#060608', color:'#f0f0f0', textAlign:'center', padding:32,
    }}>
      <div style={{
        fontFamily:'Bebas Neue,sans-serif', fontSize:140, letterSpacing:8,
        color:'rgba(228,176,32,0.15)', lineHeight:1, marginBottom:8,
      }}>404</div>
      <h1 style={{ fontFamily:'Bebas Neue,sans-serif', fontSize:32, letterSpacing:4, margin:'0 0 12px', color:'#f0f0f0' }}>
        STUMPED!
      </h1>
      <p style={{ color:'rgba(240,240,240,0.4)', fontSize:16, marginBottom:36 }}>
        This page is out for a duck. Let&apos;s get you back to the crease.
      </p>
      <Link href="/" style={{
        padding:'12px 32px', background:'linear-gradient(135deg,#e4b020,#c9940f)',
        color:'#000', textDecoration:'none', borderRadius:8,
        fontSize:14, fontWeight:700, letterSpacing:2,
      }}>
        BACK TO HOME
      </Link>
    </div>
  )
}
