// src/components/BgOrbs.jsx
// Decorative animated gradient orbs + grid overlay for the background

export default function BgOrbs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">

      {/* Orb 1 – Indigo top-left */}
      {/* CHANGED: Reduced size from 700px to 400px on mobile using clamp().
          700px orb on a 375px screen wastes GPU memory and bleeds far off-screen.
          clamp(400px, 60vw, 700px) scales smoothly: ~225px on phone → 700px on wide desktop. */}
      <div
        className="animate-floatA absolute rounded-full"
        style={{
          width:      'clamp(400px, 60vw, 700px)',
          height:     'clamp(400px, 60vw, 700px)',
          background: 'radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)',
          top: '-200px', left: '-200px',
        }}
      />

      {/* Orb 2 – Pink right-center */}
      {/* CHANGED: Scaled down from 600px using clamp() for the same reason.
          clamp(300px, 50vw, 600px) keeps it proportional across breakpoints. */}
      <div
        className="animate-floatB absolute rounded-full"
        style={{
          width:      'clamp(300px, 50vw, 600px)',
          height:     'clamp(300px, 50vw, 600px)',
          background: 'radial-gradient(circle, rgba(236,72,153,0.14) 0%, transparent 70%)',
          top: '30%', right: '-150px',
        }}
      />

      {/* Orb 3 – Cyan bottom-center */}
      {/* CHANGED: clamp(220px, 45vw, 500px) — smaller floor so it doesn't
          dominate the bottom of a phone screen. */}
      <div
        className="animate-floatC absolute rounded-full"
        style={{
          width:      'clamp(220px, 45vw, 500px)',
          height:     'clamp(220px, 45vw, 500px)',
          background: 'radial-gradient(circle, rgba(6,182,212,0.13) 0%, transparent 70%)',
          bottom: '-100px', left: '30%',
        }}
      />

      {/* Orb 4 – Amber bottom-right */}
      {/* CHANGED: clamp(150px, 28vw, 300px) — keeps the smallest orb
          proportionally small on all screen sizes. */}
      <div
        className="animate-floatA-rev absolute rounded-full"
        style={{
          width:      'clamp(150px, 28vw, 300px)',
          height:     'clamp(150px, 28vw, 300px)',
          background: 'radial-gradient(circle, rgba(251,191,36,0.10) 0%, transparent 70%)',
          bottom: '20%', right: '20%',
        }}
      />

      {/* Subtle dot-grid overlay */}
      {/* CHANGED: Swapped fixed 60px grid for clamp(40px, 6vw, 60px).
          Tighter grid (≈40px) on small screens looks cleaner and less coarse.
          Scales up to the original 60px on desktop. */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px), ' +
            'linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)',
          backgroundSize: 'clamp(40px, 6vw, 60px) clamp(40px, 6vw, 60px)',
        }}
      />
    </div>
  )
}