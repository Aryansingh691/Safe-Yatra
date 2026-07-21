const features = [
  { icon: '🪪', num: '01', title: 'Digital tourist ID', desc: 'Unique QR-based identity on registration. Instantly verifiable at any checkpoint — no paperwork needed.' },
  { icon: '📍', num: '02', title: 'Geo-fencing alerts', desc: 'Predefined danger zones on the map. Instant alerts fire the moment a tourist enters a restricted area.' },
  { icon: '🤖', num: '03', title: 'AI pattern detection', desc: 'Smart anomaly detection monitors tourist movement. Unusual behavior triggers proactive alerts automatically.' },
  { icon: '🖥️', num: '04', title: 'Authority dashboard', desc: 'Police and emergency teams get a live map dashboard with all active tourists, statuses and alerts.' },
  { icon: '🆘', num: '05', title: 'One-tap SOS', desc: 'In any emergency, tourists press SOS — live location instantly broadcast to all nearby authorities.' },
  { icon: '🏥', num: '06', title: 'Emergency route clear', desc: 'Registered hospitals and emergency routes are pre-mapped for fastest possible response times.' },
  { icon: '📴', num: '07', title: 'Offline mode', desc: 'No internet? Cached data keeps emergency contacts and digital ID accessible at all times.' },
  { icon: '🔒', num: '08', title: 'Secure authentication', desc: 'JWT-based secure login with encrypted tourist data protected at every layer of the system.' },
]

export default function Features() {
  return (
    <section id="features" style={{ background: '#04090f', padding: '72px 40px', borderBottom: '0.5px solid #0f1e35' }}>
      <div style={{ marginBottom: '40px' }}>
        <div style={{
          fontSize: '11px', fontWeight: 500, letterSpacing: '.14em',
          textTransform: 'uppercase', color: '#4f8ef7',
          display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px'
        }}>
          <span style={{ width: '18px', height: '1px', background: '#4f8ef7', display: 'inline-block' }} />
          Core features
        </div>
        <div style={{ fontSize: '32px', fontWeight: 500, color: '#f0f4f8', marginBottom: '10px', letterSpacing: '-.02em' }}>
          Everything tourists need to stay safe
        </div>
        <div style={{ fontSize: '14px', color: '#4a5e7a', lineHeight: 1.7, maxWidth: '460px' }}>
          A complete safety ecosystem — from digital identity to real-time emergency response, all in one platform.
        </div>
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '12px',
      }}>
        {features.map((f, i) => (
          <div
            key={i}
            className="fade-up"
            style={{
              background: '#04090f',
              padding: '28px 24px',
              borderRadius: '12px',
              border: '0.5px solid #0f1e35',
              cursor: 'default',
              transitionDelay: `${i * 0.06}s`,
              transition: 'border-color 0.25s, background 0.25s, transform 0.25s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = '#4f8ef7'
              e.currentTarget.style.background = '#070e1c'
              e.currentTarget.style.transform = 'translateY(-3px)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = '#0f1e35'
              e.currentTarget.style.background = '#04090f'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            <div style={{ fontSize: '10px', color: '#1a3050', fontWeight: 500, letterSpacing: '.06em', marginBottom: '10px' }}>{f.num}</div>
            <span style={{ fontSize: '20px', display: 'block', marginBottom: '14px' }}>{f.icon}</span>
            <div style={{ fontSize: '14px', fontWeight: 500, color: '#c8d8f0', marginBottom: '6px' }}>{f.title}</div>
            <div style={{ fontSize: '12px', color: '#354d68', lineHeight: 1.65 }}>{f.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}