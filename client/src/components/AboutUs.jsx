const team = [
  { init: 'AS', name: 'Ankit Sinha',     role: 'Full Stack Developer', color: '#1d4ed8' },
  { init: 'AR', name: 'Aryan Singh',     role: 'Research & Demo',      color: '#0f766e' },
]

export default function AboutUs() {
  return (
    <section id="about" style={{ background: '#04090f', padding: '72px 40px', borderBottom: '0.5px solid #0f1e35' }}>
      <div style={{
        fontSize: '11px', fontWeight: 500, letterSpacing: '.14em',
        textTransform: 'uppercase', color: '#4f8ef7',
        display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px'
      }}>
        <span style={{ width: '18px', height: '1px', background: '#4f8ef7', display: 'inline-block' }} />
        About us
      </div>
      <div style={{ fontSize: '32px', fontWeight: 500, color: '#f0f4f8', marginBottom: '10px', letterSpacing: '-.02em' }}>
        Built for Bharat's travellers
      </div>
      <div style={{ fontSize: '14px', color: '#4a5e7a', lineHeight: 1.7, maxWidth: '460px' }}>
        A passionate team solving real safety problems for tourists in Northeast India.
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', marginTop: '40px', alignItems: 'start' }}>
        <div>
          {[
            "SafeYatra is a full-stack MERN + AI project. Our mission is to make Northeast India's tourist destinations safe for every traveller through smart technology.",
            "Northeast India receives millions of tourists annually — but lacks a unified digital safety infrastructure. SafeYatra bridges this gap using React.js, Node.js, MongoDB, Socket.io and AI-based anomaly detection.",
            "We believe safety should be invisible — always present, never intrusive. SafeYatra works silently in the background so tourists can focus on the experience."
          ].map((text, i) => (
            <p key={i} style={{ fontSize: '13px', color: '#4a5e7a', lineHeight: 1.8, marginBottom: '12px' }}>{text}</p>
          ))}
          <div style={{ display: 'flex', gap: '24px', marginTop: '20px' }}>
            {[['AI','Powered'],['24/7','Monitoring'],['MERN','Stack']].map(([n,l]) => (
              <div key={l}>
                <div style={{ fontSize: '22px', fontWeight: 500, color: '#4f8ef7' }}>{n}</div>
                <div style={{ fontSize: '11px', color: '#2d3f55', marginTop: '2px' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <span style={{
            fontSize: '10px', fontWeight: 500, textTransform: 'uppercase',
            letterSpacing: '.12em', color: '#2d3f55', marginBottom: '14px', display: 'block'
          }}>Our team</span>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '16px' }}>
            {team.map((t, i) => (
              <div key={i} className="fade-up" style={{
                background: '#080f1d', border: '0.5px solid #0f1e35',
                borderRadius: '10px', padding: '14px',
                display: 'flex', alignItems: 'center', gap: '10px',
                transition: 'background .18s', transitionDelay: `${i * 0.08}s`,
                cursor: 'default'
              }}
                onMouseEnter={e => e.currentTarget.style.background = '#0a1525'}
                onMouseLeave={e => e.currentTarget.style.background = '#080f1d'}
              >
                <div style={{
                  width: '38px', height: '38px', borderRadius: '50%',
                  background: t.color, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: '12px',
                  fontWeight: 500, color: '#fff', flexShrink: 0
                }}>{t.init}</div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 500, color: '#c8d8f0' }}>{t.name}</div>
                  <div style={{ fontSize: '11px', color: '#2d3f55', marginTop: '2px' }}>{t.role}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{
            background: '#060d1a', border: '0.5px solid #1a3050',
            borderRadius: '10px', padding: '14px 16px',
            display: 'flex', alignItems: 'center', gap: '12px'
          }}>
            <span style={{ fontSize: '20px' }}>🏆</span>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 500, color: '#4f8ef7' }}>Welcome to all our users</div>
              <div style={{ fontSize: '11px', color: '#2d3f55', marginTop: '2px' }}>Built whole-heartedly for Bharat</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}