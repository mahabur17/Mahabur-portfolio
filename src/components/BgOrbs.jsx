// src/components/BgOrbs.jsx
// Decorative animated gradient orbs + grid overlay for the background

export default function BgOrbs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">

      {/* Orb 1 – Indigo top-left */}
      <div
        className="animate-floatA absolute rounded-full"
        style={{
          width: 700, height: 700,
          background: 'radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)',
          top: '-200px', left: '-200px',
        }}
      />

      {/* Orb 2 – Pink right-center */}
      <div
        className="animate-floatB absolute rounded-full"
        style={{
          width: 600, height: 600,
          background: 'radial-gradient(circle, rgba(236,72,153,0.14) 0%, transparent 70%)',
          top: '30%', right: '-150px',
        }}
      />

      {/* Orb 3 – Cyan bottom-center */}
      <div
        className="animate-floatC absolute rounded-full"
        style={{
          width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(6,182,212,0.13) 0%, transparent 70%)',
          bottom: '-100px', left: '30%',
        }}
      />

      {/* Orb 4 – Amber bottom-right */}
      <div
        className="animate-floatA-rev absolute rounded-full"
        style={{
          width: 300, height: 300,
          background: 'radial-gradient(circle, rgba(251,191,36,0.10) 0%, transparent 70%)',
          bottom: '20%', right: '20%',
        }}
      />

      {/* Subtle dot-grid overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px), ' +
            'linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
    </div>
  )
}
