import { useState } from 'react'

const info = [
  { icon: '📧', label: 'Email', value: 'safeyatra@team.com' },
  { icon: '📱', label: 'Phone', value: '+91 00000 00000' },
]

const stack = ['React.js','Node.js','MongoDB','Socket.io','Google Maps API','JWT Auth']

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = e => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  const inp = {
    width: '100%', background: '#060d1a',
    border: '0.5px solid #0f1e35', borderRadius: '8px',
    padding: '9px 12px', fontSize: '13px', color: '#8aa0bc',
    fontFamily: 'inherit', outline: 'none'
  }

  return (
    <section id="contact" style={{ background: '#060d1a', padding: '72px 40px' }}>
      <div style={{
        fontSize: '11px', fontWeight: 500, letterSpacing: '.14em',
        textTransform: 'uppercase', color: '#4f8ef7',
        display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px'
      }}>
        <span style={{ width: '18px', height: '1px', background: '#4f8ef7', display: 'inline-block' }} />
        Contact
      </div>
      <div style={{ fontSize: '32px', fontWeight: 500, color: '#f0f4f8', marginBottom: '10px', letterSpacing: '-.02em' }}>
        Get in touch
      </div>
      <div style={{ fontSize: '14px', color: '#4a5e7a', lineHeight: 1.7, maxWidth: '460px' }}>
        Have questions about SafeYatra? Reach out to our team anytime.
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '40px', marginTop: '40px', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {info.map((c, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: '14px',
              padding: '16px', background: '#04090f',
              border: '0.5px solid #0f1e35', borderRadius: '10px'
            }}>
              <div style={{
                width: '36px', height: '36px', background: '#0a1628',
                border: '0.5px solid #1a3050', borderRadius: '8px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '16px', flexShrink: 0
              }}>{c.icon}</div>
              <div>
                <div style={{ fontSize: '11px', color: '#2d3f55', marginBottom: '3px' }}>{c.label}</div>
                <div style={{ fontSize: '13px', color: '#8aa0bc', fontWeight: 500 }}>{c.value}</div>
              </div>
            </div>
          ))}

          <div style={{ padding: '20px', background: '#04090f', border: '0.5px solid #0f1e35', borderRadius: '10px' }}>
            <div style={{ fontSize: '11px', color: '#2d3f55', marginBottom: '12px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.1em' }}>Tech stack</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {stack.map(s => (
                <span key={s} style={{
                  fontSize: '11px', color: '#4a5e7a',
                  background: '#060d1a', border: '0.5px solid #0f1e35',
                  borderRadius: '4px', padding: '3px 8px'
                }}>{s}</span>
              ))}
            </div>
          </div>
        </div>

        <div style={{ background: '#04090f', border: '0.5px solid #0f1e35', borderRadius: '14px', padding: '28px' }}>
          <form onSubmit={submit}>
            {[
              { label: 'Your name',     name: 'name',    type: 'text',  placeholder: 'Full name' },
              { label: 'Email address', name: 'email',   type: 'email', placeholder: 'you@example.com' },
              { label: 'Subject',       name: 'subject', type: 'text',  placeholder: "What's this about?" },
            ].map(f => (
              <div key={f.name} style={{ marginBottom: '14px' }}>
                <label style={{ fontSize: '11px', color: '#4a5e7a', display: 'block', marginBottom: '5px', fontWeight: 500 }}>{f.label}</label>
                <input name={f.name} type={f.type} placeholder={f.placeholder}
                  value={form[f.name]} onChange={handle} required style={inp} />
              </div>
            ))}
            <div style={{ marginBottom: '14px' }}>
              <label style={{ fontSize: '11px', color: '#4a5e7a', display: 'block', marginBottom: '5px', fontWeight: 500 }}>Message</label>
              <textarea name="message" placeholder="Write your message..."
                value={form.message} onChange={handle} required
                style={{ ...inp, resize: 'vertical', minHeight: '90px' }} />
            </div>
            <button type="submit" style={{
              width: '100%', background: sent ? '#22c55e' : '#4f8ef7',
              color: '#060d1a', border: 'none', borderRadius: '8px',
              padding: '11px', fontSize: '13px', fontWeight: 500,
              cursor: 'pointer', fontFamily: 'inherit',
              transition: 'background .3s'
            }}>
              {sent ? '✓ Message sent!' : 'Send message →'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}