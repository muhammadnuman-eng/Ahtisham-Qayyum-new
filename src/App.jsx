import { useState, useEffect, Suspense, lazy } from 'react'
import Navbar from './components/Navbar'
import './App.css'

import { Routes, Route, useLocation } from 'react-router-dom'

// Lazy load components for better performance
const Hero = lazy(() => import('./components/Hero'))
const Experience = lazy(() => import('./components/Experience'))
const Education = lazy(() => import('./components/Education'))
const About = lazy(() => import('./components/About'))
const Projects = lazy(() => import('./components/Projects'))
const Skills = lazy(() => import('./components/Skills'))
const Contact = lazy(() => import('./components/Contact'))
const Footer = lazy(() => import('./components/Footer'))
const AllProjects = lazy(() => import('./pages/AllProjects'))

// Loading component
const LoadingSpinner = () => (
  <div className="loading-spinner">
    <div className="spinner"></div>
  </div>
)

// ScrollToTop component to reset scroll on route change
const ScrollToTop = () => {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'experience', 'education', 'about', 'skills', 'projects', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    if (window.location.pathname === '/') {
      window.addEventListener('scroll', handleScroll)
    }
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="App">
      <ScrollToTop />
      <Navbar activeSection={activeSection} />
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={
            <Suspense fallback={<LoadingSpinner />}>
              <>
                <Hero />
                <Experience />
                <Education />
                <About />
                <Skills />
                <Projects />
                <Contact />
              </>
            </Suspense>
          } />
          <Route path="/all-projects" element={<AllProjects />} />
        </Routes>
        <Footer />
      </Suspense>
    </div>
  )
}

export default App

