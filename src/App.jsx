// src/App.jsx
// Root component — assembles all sections in order.

import BgOrbs     from './components/BgOrbs'
import Navbar     from './components/Navbar'
import Hero       from './components/Hero'
import About      from './components/About'
import Work       from './components/Work'
import Experience from './components/Experience'
import Contact    from './components/Contact'
import Footer     from './components/Footer'

export default function App() {
  return (
    <div style={{ background: '#080814', minHeight: '100vh' }}>

      {/* Fixed animated background orbs */}
      <BgOrbs />

      {/* Fixed navigation bar */}
      <Navbar />

      {/* Page sections */}
      <main>
        <Hero />
        <About />
        <Work />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
