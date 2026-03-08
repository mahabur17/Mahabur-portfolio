// src/components/Contact.jsx
import { useState } from 'react'
import SectionWrapper, { SectionLabel, SectionTitle } from './SectionWrapper'

const YOUR_EMAIL = 'm.rahman15424@gmail.com'

const contactInfo = [
  { icon: '📧', label: 'Email',         value: YOUR_EMAIL,          color: '#6366f1' },
  { icon: '📍', label: 'Location',      value: 'Bangladesh',        color: '#ec4899' },
  { icon: '🕒', label: 'Response Time', value: 'Within 24 hours',   color: '#22d3ee' },
  { icon: '💼', label: 'Status',        value: 'Open to work ✨',   color: '#fbbf24' },
]

function InfoCard({ icon, label, value, color }) {
  return (
    <div
      // CHANGED: Added overflow-hidden so long values (like email) don't break the card layout
      className="glass-card flex items-center gap-4 px-4 py-4 overflow-hidden"
      style={{ borderRadius: 14 }}
    >
      {/* CHANGED: Icon size reduced slightly on mobile — w-10 h-10 default, w-11 h-11 on sm+ */}
      <div
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-[12px] flex items-center justify-center text-lg flex-shrink-0"
        style={{ background: `${color}18`, border: `1px solid ${color}44` }}
      >
        {icon}
      </div>
      {/* CHANGED: min-w-0 allows text to truncate instead of overflowing the card */}
      <div className="min-w-0">
        <p
          className="text-[0.68rem] uppercase tracking-[0.12em] mb-0.5"
          style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
        >
          {label}
        </p>
        {/* CHANGED: Added truncate so long email addresses don't overflow on small screens */}
        <p
          className="text-sm font-medium truncate"
          style={{ fontFamily: 'var(--font-body)', color: 'rgba(255,255,255,0.78)' }}
        >
          {value}
        </p>
      </div>
    </div>
  )
}

export default function Contact() {
  const [form, setForm]             = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus]         = useState('idle')   // idle | sending | success | error
  const [focused, setFocused]       = useState(null)
  const [emailError, setEmailError] = useState('')

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(form.email)) {
      setEmailError('Please enter a valid email address.')
      return
    }
    setEmailError('')

    setStatus('sending')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${YOUR_EMAIL}`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name:    form.name,
          email:   form.email,
          subject: form.subject || 'Portfolio Contact',
          message: form.message,
        }),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputStyle = (field) => ({
    background:  focused === field ? 'rgba(99,102,241,0.08)' : 'rgba(255,255,255,0.03)',
    borderColor: focused === field ? 'rgba(99,102,241,0.6)'  : 'rgba(255,255,255,0.08)',
  })

  return (
    <SectionWrapper id="contact">
      <SectionLabel>Get In Touch</SectionLabel>
      <SectionTitle>Contact Me</SectionTitle>

      {/* CHANGED: Reduced bottom margin on mobile (mb-8) vs desktop (mb-12).
                   Removed max-w-[460px] so text uses full width on small screens. */}
      <p
        className="text-sm md:text-base leading-[1.75] mb-8 md:mb-12 md:max-w-[460px]"
        style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
      >
        Have a project in mind or want to collaborate? I'd love to hear from you.
        Drop a message and I'll get back to you within 24 hours.
      </p>

      {/* Layout already uses flex-col md:flex-row — no change needed here */}
      <div className="contact-grid flex flex-col md:flex-row gap-8 md:gap-10 items-start">

        {/* ── Info cards ── */}
        {/* CHANGED: On mobile, show info cards as a 2-column grid instead of a tall
                     single-column stack — saves vertical space on small screens.
                     On md+ it reverts to the original single-column sidebar (flex-col). */}
        <div className="grid grid-cols-2 md:grid-cols-1 gap-3 md:gap-4 w-full md:w-[270px] md:flex-shrink-0">
          {contactInfo.map((item) => (
            <InfoCard key={item.label} {...item} />
          ))}
        </div>

        {/* ── Form ── */}
        {/* CHANGED: Reduced padding on mobile (p-5) vs desktop (p-8) to prevent
                     the form from feeling cramped inside its glass card */}
        <div
          className="glass-card flex-1 w-full p-5 sm:p-8"
          style={{ borderRadius: 22, transform: 'none', transition: 'none' }}
        >
          <form onSubmit={handleSubmit} noValidate>

            {/* Row: Name + Email — already responsive with grid-cols-1 sm:grid-cols-2 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="form-label">Your Name *</label>
                <input
                  required
                  className="form-input"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused(null)}
                  placeholder="John Doe"
                  style={inputStyle('name')}
                />
              </div>
              <div>
                <label className="form-label">Email Address *</label>
                <input
                  required
                  type="email"
                  className="form-input"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  placeholder="john@example.com"
                  style={{
                    ...inputStyle('email'),
                    borderColor: emailError ? 'rgba(248,113,113,0.6)' : inputStyle('email').borderColor,
                  }}
                />
                {emailError && (
                  <p style={{ color: '#f87171', fontSize: '0.75rem', marginTop: 4, fontFamily: 'var(--font-body)' }}>
                    {emailError}
                  </p>
                )}
              </div>
            </div>

            {/* Subject */}
            <div className="mb-4">
              <label className="form-label">Subject</label>
              <input
                className="form-input"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                onFocus={() => setFocused('subject')}
                onBlur={() => setFocused(null)}
                placeholder="Project Inquiry"
                style={inputStyle('subject')}
              />
            </div>

            {/* Message */}
            {/* CHANGED: Reduced rows from 5 to 4 on all sizes — saves screen space on
                         mobile while still giving enough room. minHeight kept at 120px. */}
            <div className="mb-5 md:mb-6">
              <label className="form-label">Message *</label>
              <textarea
                required
                className="form-input resize-y"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                onFocus={() => setFocused('message')}
                onBlur={() => setFocused(null)}
                placeholder="Tell me about your project..."
                style={{ ...inputStyle('message'), minHeight: 120 }}
              />
            </div>

            {/* Submit */}
            {/* CHANGED: Reduced vertical padding on mobile (py-3) vs desktop (py-4)
                         so button doesn't feel oversized on small screens */}
            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full py-3 md:py-4 rounded-xl font-bold text-white text-sm md:text-base tracking-wide transition-all duration-200"
              style={{
                background:  status === 'sending'
                  ? 'rgba(99,102,241,0.4)'
                  : 'linear-gradient(135deg, #6366f1, #ec4899)',
                border:      'none',
                cursor:      status === 'sending' ? 'not-allowed' : 'pointer',
                fontFamily:  'var(--font-body)',
                letterSpacing: '0.04em',
                boxShadow:   status !== 'sending' ? '0 0 30px rgba(99,102,241,0.3)' : 'none',
              }}
              onMouseEnter={(e) => {
                if (status !== 'sending')
                  e.currentTarget.style.boxShadow = '0 0 50px rgba(99,102,241,0.5)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 0 30px rgba(99,102,241,0.3)'
              }}
            >
              {status === 'sending' ? 'Sending…' : 'Send Message →'}
            </button>

            {/* Feedback messages — no changes needed, already responsive */}
            {status === 'success' && (
              <p
                className="mt-4 text-sm text-center px-4 py-3 rounded-xl"
                style={{
                  background: 'rgba(52,211,153,0.1)',
                  border:     '1px solid rgba(52,211,153,0.3)',
                  color:      '#34d399',
                  fontFamily: 'var(--font-body)',
                }}
              >
                ✅ Message sent! I'll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p
                className="mt-4 text-sm text-center px-4 py-3 rounded-xl"
                style={{
                  background: 'rgba(248,113,113,0.1)',
                  border:     '1px solid rgba(248,113,113,0.3)',
                  color:      '#f87171',
                  fontFamily: 'var(--font-body)',
                }}
              >
                ❌ Something went wrong. Please try again or email me directly.
              </p>
            )}
          </form>
        </div>
      </div>
    </SectionWrapper>
  )
}