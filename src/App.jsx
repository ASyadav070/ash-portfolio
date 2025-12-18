import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ReactLenis } from '@studio-freight/react-lenis'
import Hero from './sections/Hero'
import About from './sections/About'
import TechStack from './components/TechStack'
import Projects from './sections/Projects'
import Contact from './sections/Contact'
import DotGrid from './components/react-bits/DotGrid'

function App() {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
      <Router>
        {/* Fixed DotGrid Background */}
        <div className="fixed inset-0 z-0 bg-black">
          <DotGrid
            dotSize={2}
            gap={25}
            baseColor="#5227FF"
            activeColor="#5227FF"
            proximity={150}
          />
        </div>
        
        <div className="relative z-10 w-full min-h-screen flex flex-col gap-0">
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                <About />
                <TechStack />
                <Projects />
                <Contact />
              </>
            } />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </Router>
    </ReactLenis>
  )
}

export default App
