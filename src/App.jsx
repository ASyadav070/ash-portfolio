import React, { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ReactLenis } from '@studio-freight/react-lenis'
import Hero from './sections/Hero'
const About = lazy(() => import('./sections/About'))
const TechStack = lazy(() => import('./components/TechStack'))
const Projects = lazy(() => import('./sections/Projects'))
const Contact = lazy(() => import('./sections/Contact'))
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
                <Suspense fallback={<div />}>
                  <About />
                  <TechStack />
                  <Projects />
                  <Contact />
                </Suspense>
              </>
            } />
            <Route path="/about" element={<Suspense fallback={<div />}><About /></Suspense>} />
            <Route path="/projects" element={<Suspense fallback={<div />}><Projects /></Suspense>} />
            <Route path="/contact" element={<Suspense fallback={<div />}><Contact /></Suspense>} />
          </Routes>
        </div>
      </Router>
    </ReactLenis>
  )
}

export default App
