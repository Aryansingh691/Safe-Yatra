const steps = [
  { num: '01', icon: '📝', title: 'Register & get digital ID', desc: 'Tourist registers and instantly receives a unique QR-based digital identity verifiable by any authority.' },
  { num: '02', icon: '📡', title: 'Enable live tracking', desc: 'One tap enables location sharing and real-time zone boundary monitoring begins immediately.' },
  { num: '03', icon: '🤖', title: 'AI monitors in background', desc: 'Smart AI watches silently for anomalies — unusual stops, restricted zones or behavioural patterns.' },
  { num: '04', icon: '🚨', title: 'Alert or SOS triggered', desc: 'Danger detected or SOS pressed — instant alerts fire to all nearby authorities with live location.' },
  { num: '05', icon: '👮', title: 'Authority responds', desc: 'Police dashboard shows incident live. Response team dispatched and tourist contacted immediately.' },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" style={{ background: '#060d1a', padding: '72px 40px', borderBottom: '0.5px solid #0f1e35' }}>
      <div style={{
        fontSize: '11px', fontWeight: 500, letterSpacing: '.14em',
        textTransform: 'uppercase', color: '#4f8ef7',
        display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px'
      }}>
        <span style={{ width: '18px', height: '1px', background: '#4f8ef7', display: 'inline-block' }} />
        How it works
      </div>
      <div style={{ fontSize: '32px', fontWeight: 500, color: '#f0f4f8', marginBottom: '10px', letterSpacing: '-.02em' }}>
        Simple. Fast. Life-saving.
      </div>
      <div style={{ fontSize: '14px', color: '#4a5e7a', lineHeight: 1.7, maxWidth: '460px' }}>
        From registration to emergency response — the entire SafeYatra flow in 5 steps.
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)',
        gap: 0, marginTop: '48px', position: 'relative'
      }}>
        {/* connector line */}
        <div style={{
          position: 'absolute', top: '19px', left: '10%', right: '10%',
          height: '0.5px', background: '#0f1e35'
        }} />

        {steps.map((s, i) => (
          <div
            key={i}
            className="fade-up"
            style={{
              textAlign: 'center',
              padding: '0 10px',
              transitionDelay: `${i * 0.08}s`,
              cursor: 'default',
            }}
            onMouseEnter={e => {
              // circle
              e.currentTarget.querySelector('.step-circle').style.background = '#4f8ef7'
              e.currentTarget.querySelector('.step-circle').style.borderColor = '#4f8ef7'
              e.currentTarget.querySelector('.step-circle').style.color = '#060d1a'
              // title
              e.currentTarget.querySelector('.step-title').style.color = '#4f8ef7'
              // desc
              e.currentTarget.querySelector('.step-desc').style.color = '#6b8ab0'
              // card bg
              e.currentTarget.style.background = '#070e1c'
              e.currentTarget.style.borderRadius = '12px'
            }}
            onMouseLeave={e => {
              // circle — keep 01 always blue
              const isFirst = i === 0
              e.currentTarget.querySelector('.step-circle').style.background = isFirst ? '#4f8ef7' : '#04090f'
              e.currentTarget.querySelector('.step-circle').style.borderColor = isFirst ? '#4f8ef7' : '#1a3050'
              e.currentTarget.querySelector('.step-circle').style.color = isFirst ? '#060d1a' : '#4f8ef7'
              // title
              e.currentTarget.querySelector('.step-title').style.color = '#8aa0bc'
              // desc
              e.currentTarget.querySelector('.step-desc').style.color = '#2d3f55'
              // card bg
              e.currentTarget.style.background = 'transparent'
            }}
          >
            {/* circle */}
            <div
              className="step-circle"
              style={{
                width: '38px', height: '38px', borderRadius: '50%',
                background: i === 0 ? '#4f8ef7' : '#04090f',
                border: `0.5px solid ${i === 0 ? '#4f8ef7' : '#1a3050'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 16px',
                fontSize: '11px', fontWeight: 500,
                color: i === 0 ? '#060d1a' : '#4f8ef7',
                position: 'relative', zIndex: 1,
                transition: 'background 0.25s, border-color 0.25s, color 0.25s',
              }}
            >{s.num}</div>

            {/* icon */}
            <span style={{ fontSize: '18px', display: 'block', marginBottom: '10px' }}>{s.icon}</span>

            {/* title */}
            <div
              className="step-title"
              style={{
                fontSize: '12px', fontWeight: 500,
                color: '#8aa0bc', marginBottom: '6px',
                lineHeight: 1.35,
                transition: 'color 0.25s',
              }}
            >{s.title}</div>

            {/* desc */}
            <div
              className="step-desc"
              style={{
                fontSize: '11px', color: '#2d3f55',
                lineHeight: 1.6,
                transition: 'color 0.25s',
              }}
            >{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}