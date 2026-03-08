// src/components/Footer.jsx

const socialLinks = [
  { label: 'GitHub',   href: 'https://github.com/',   icon: '⌥' },
  { label: 'LinkedIn', href: 'https://linkedin.com/',  icon: 'in' },
  { 
    label: 'Facebook', 
    href: 'https://web.facebook.com/profile.php?id=61569927522652', 
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    )
  }
]

export default function Footer() {
  return (
    <footer
      className="relative z-10 text-center"
      style={{
        borderTop: '1px solid rgba(255,255,255,0.05)',
        padding:   '3rem 1.5rem 2.5rem',
      }}
    >
      {/* Social links */}
      <div className="flex justify-center gap-6 mb-6">
        {socialLinks.map(({ label, href, icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-200"
            style={{
              background:  'rgba(255,255,255,0.04)',
              border:      '1px solid rgba(255,255,255,0.08)',
              color:       'var(--text-muted)',
              textDecoration: 'none',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background   = 'rgba(99,102,241,0.12)'
              e.currentTarget.style.borderColor  = 'rgba(99,102,241,0.4)'
              e.currentTarget.style.color        = '#818cf8'
              e.currentTarget.style.transform    = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background   = 'rgba(255,255,255,0.04)'
              e.currentTarget.style.borderColor  = 'rgba(255,255,255,0.08)'
              e.currentTarget.style.color        = 'var(--text-muted)'
              e.currentTarget.style.transform    = 'translateY(0)'
            }}
          >
            {icon}
          </a>
        ))}
      </div>

      <p
        className="text-[0.82rem]"
        style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
      >
        Designed & Built by{' '}
        <span className="gradient-text-sm font-bold">Md.Mahabur Rahman</span>
        {' '}· {new Date().getFullYear()}
      </p>
    </footer>
  )
}
