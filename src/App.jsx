import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Features from './components/Features'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  useEffect(() => {
    // Remove hash da URL quando estiver no topo
    const removeHashIfAtTop = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      if (scrollTop < 100 && window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search)
      }
    }

    // Verifica na inicialização e após navegação
    const checkInitialPosition = () => {
      // Aguarda um pouco para garantir que o scroll foi processado
      setTimeout(() => {
        removeHashIfAtTop()
      }, 300)
    }

    // Listener de scroll
    const handleScroll = () => {
      removeHashIfAtTop()
    }

    // Listener para mudanças de hash
    const handleHashChange = () => {
      setTimeout(() => {
        removeHashIfAtTop()
      }, 500)
    }

    checkInitialPosition()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('hashchange', handleHashChange)
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  return (
    <div className="font-inter text-[#1C3A34] bg-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Features />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App

