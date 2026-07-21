import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section id="home" style={{
      background: '#060d1a',
      padding: '72px 40px 56px',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '40px',
      alignItems: 'center',
      borderBottom: '0.5px solid #0f1e35'
    }}>
      <div>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '6px',
          background: '#0a1628', border: '0.5px solid #1a3050',
          borderRadius: '6px', padding: '5px 12px',
          fontSize: '11px', color: '#4a6080', fontWeight: 500, marginBottom: '24px'
        }}>
          <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#4f8ef7', display: 'inline-block' }} />
          Welcome to SafeYatra
        </div>

        <h1 style={{
          fontSize: '36px', fontWeight: 500, color: '#f0f4f8',
          lineHeight: 1.12, letterSpacing: '-.025em', marginBottom: '14px'
        }}>
          Tourist Safety in<br />
          <span style={{ color: '#4f8ef7' }}>Northeast India</span><br />
          — Reimagined
        </h1>

        <p style={{
          fontSize: '13px', color: '#4a5e7a', lineHeight: 1.75,
          marginBottom: '28px', maxWidth: '400px'
        }}>
          Real-time tracking, AI-powered threat detection, geo-fencing alerts,
          and instant SOS response — keeping every tourist safe, every step of the journey.
        </p>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '36px' }}>
          <button onClick={() => navigate('/register')} style={{
            background: '#4f8ef7', color: '#060d1a', border: 'none',
            borderRadius: '8px', padding: '10px 20px',
            fontSize: '13px', fontWeight: 500, cursor: 'pointer'
          }}>Get Started</button>
          <a href="#features" style={{
            background: 'transparent', color: '#6b8ab0',
            border: '0.5px solid #1a3050', borderRadius: '8px',
            padding: '10px 20px', fontSize: '13px',
            cursor: 'pointer', textDecoration: 'none',
            display: 'inline-flex', alignItems: 'center'
          }}>Explore Features</a>
        </div>

        <div style={{ display: 'flex', gap: '28px' }}>
          {[['24/7','Live Monitoring'],['<30s','SOS Response'],['100%','Secure Digital ID']].map(([n,l]) => (
            <div key={l}>
              <div style={{ fontSize: '20px', fontWeight: 500, color: '#4f8ef7', letterSpacing: '-.02em' }}
                dangerouslySetInnerHTML={{ __html: n }} />
              <div style={{ fontSize: '11px', color: '#2d3f55', marginTop: '2px' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: '#080f1d', border: '0.5px solid #0f1e35', borderRadius: '14px', padding: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <span style={{ fontSize: '12px', fontWeight: 500, color: '#8aa0bc' }}>Live Tourist Map — NE India</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: '#22c55e' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
            LIVE
          </span>
        </div>

        <div style={{
          background: '#04090f', borderRadius: '10px', height: '130px',
          marginBottom: '14px', position: 'relative', border: '0.5px solid #0f1e35'
        }}>
          {[
            { bg: '#22c55e', top: '42%', left: '25%' },
            { bg: '#ef4444', top: '25%', left: '60%' },
            { bg: '#f59e0b', top: '62%', left: '50%' },
          ].map((p, i) => (
            <div key={i} style={{
              position: 'absolute', width: '12px', height: '12px',
              borderRadius: '50%', background: p.bg, top: p.top, left: p.left
            }} />
          ))}
        </div>

        {[
          { init: 'AK', bg: '#1d4ed8', name: 'Arjun Kumar',  loc: 'Kaziranga Zone A',     badge: { bg: '#052010', color: '#22c55e', text: 'Safe'  }},
          { init: 'PS', bg: '#7c3aed', name: 'Priya Sharma', loc: 'Tawang — Danger Zone', badge: { bg: '#1f0a0a', color: '#ef4444', text: 'Alert' }},
          { init: 'RV', bg: '#b45309', name: 'Rahul Verma',  loc: 'SOS Activated!',        badge: { bg: '#1f1000', color: '#f59e0b', text: 'SOS'   }},
        ].map(t => (
          <div key={t.name} style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            padding: '8px 10px', background: '#04090f',
            borderRadius: '8px', marginBottom: '6px',
            border: '0.5px solid #0f1e35'
          }}>
            <div style={{
              width: '28px', height: '28px', borderRadius: '50%',
              background: t.bg, display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: '10px',
              fontWeight: 500, color: '#fff', flexShrink: 0
            }}>{t.init}</div>
            <div>
              <div style={{ fontSize: '12px', color: '#c8d8f0', fontWeight: 500 }}>{t.name}</div>
              <div style={{ fontSize: '11px', color: '#2d3f55' }}>{t.loc}</div>
            </div>
            <span style={{
              marginLeft: 'auto', fontSize: '10px', padding: '2px 8px',
              borderRadius: '4px', fontWeight: 500,
              background: t.badge.bg, color: t.badge.color
            }}>{t.badge.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}