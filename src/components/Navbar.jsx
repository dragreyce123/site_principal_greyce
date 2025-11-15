import React, { useState, useEffect } from 'react'
import { FiMenu } from 'react-icons/fi'
import logoSecundaria from '../assets/images/logo secundária.png'
import logoAllWhite from '../assets/images/LOGO ALL WHITE.png'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      setIsScrolled(scrollTop > 10)
      
      // Remove hash da URL quando estiver no topo
      if (scrollTop < 50 && window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search)
      }
    }

    // Verifica hash na inicialização
    const checkInitialHash = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      if (scrollTop < 50 && window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search)
      }
    }

    checkInitialHash()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const handleLinkClick = (e) => {
    setIsMenuOpen(false)
  }

  const handleLogoClick = (e) => {
    e.preventDefault()
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
    // Remove hash da URL ao clicar no logo
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
    setIsMenuOpen(false)
  }

  return (
    <nav 
      className={`fixed w-full z-50 py-4 px-6 transition-all duration-500 ease-in-out ${
        isScrolled 
          ? 'bg-white shadow-sm' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto flex justify-center md:justify-between items-center relative">
        <div className="flex items-center">
          <a href="#" onClick={handleLogoClick} className="flex items-center cursor-pointer">
            <img 
              src={isScrolled ? logoSecundaria : logoAllWhite} 
              alt="Dra. Greyce Kellen" 
              className={`h-16 md:h-20 w-auto transition-all duration-500 ease-in-out ${
                isScrolled 
                  ? '' 
                  : 'drop-shadow-[0_8px_16px_rgba(0,0,0,0.8)] brightness-130 contrast-150 saturate-200 filter'
              }`}
            />
          </a>
        </div>
        <div className={`hidden md:flex space-x-8 ${isMenuOpen ? 'hidden' : ''}`}>
          <a 
            href="#sobre" 
            className={`hover:text-[#B58A3A] transition-colors duration-500 ease-in-out ${isScrolled ? 'text-[#1C3A34]' : 'text-white'}`}
            onClick={handleLinkClick}
          >
            Sobre
          </a>
          <a 
            href="#servicos" 
            className={`hover:text-[#B58A3A] transition-colors duration-500 ease-in-out ${isScrolled ? 'text-[#1C3A34]' : 'text-white'}`}
            onClick={handleLinkClick}
          >
            Serviços
          </a>
          <a 
            href="#diferenciais" 
            className={`hover:text-[#B58A3A] transition-colors duration-500 ease-in-out ${isScrolled ? 'text-[#1C3A34]' : 'text-white'}`}
            onClick={handleLinkClick}
          >
            Diferenciais
          </a>
          <a 
            href="#depoimentos" 
            className={`hover:text-[#B58A3A] transition-colors duration-500 ease-in-out ${isScrolled ? 'text-[#1C3A34]' : 'text-white'}`}
            onClick={handleLinkClick}
          >
            Depoimentos
          </a>
          <a 
            href="#contato" 
            className={`hover:text-[#B58A3A] transition-colors duration-500 ease-in-out ${isScrolled ? 'text-[#1C3A34]' : 'text-white'}`}
            onClick={handleLinkClick}
          >
            Contato
          </a>
        </div>
        <div className="md:hidden absolute right-6">
          <button 
            onClick={toggleMenu} 
            className={`transition-colors duration-500 ease-in-out ${isScrolled ? 'text-[#1C3A34]' : 'text-white'}`}
          >
            <FiMenu size={24} />
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <>
          {/* Overlay escuro de fundo */}
          <div 
            className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40 top-0"
            onClick={handleLinkClick}
          />
          {/* Menu mobile */}
          <div className="md:hidden absolute top-full left-4 right-4 mt-2 bg-white shadow-xl rounded-xl p-6 space-y-4 z-50 animate-slideDown">
            <a href="#sobre" className="block text-[#1C3A34] hover:text-[#B58A3A] transition-colors duration-300 py-2 text-lg font-medium" onClick={handleLinkClick}>
              Sobre
            </a>
            <a href="#servicos" className="block text-[#1C3A34] hover:text-[#B58A3A] transition-colors duration-300 py-2 text-lg font-medium" onClick={handleLinkClick}>
              Serviços
            </a>
            <a href="#diferenciais" className="block text-[#1C3A34] hover:text-[#B58A3A] transition-colors duration-300 py-2 text-lg font-medium" onClick={handleLinkClick}>
              Diferenciais
            </a>
            <a href="#depoimentos" className="block text-[#1C3A34] hover:text-[#B58A3A] transition-colors duration-300 py-2 text-lg font-medium" onClick={handleLinkClick}>
              Depoimentos
            </a>
            <a href="#contato" className="block text-[#1C3A34] hover:text-[#B58A3A] transition-colors duration-300 py-2 text-lg font-medium" onClick={handleLinkClick}>
              Contato
            </a>
            <a 
              href="#contato" 
              className="block w-full bg-[#B58A3A] hover:bg-[#9c7732] text-white text-center px-6 py-3 rounded-md font-semibold text-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] btn-hover-effect relative overflow-hidden mt-4"
              onClick={handleLinkClick}
            >
              <span className="relative z-10">Agendar Avaliação</span>
            </a>
          </div>
        </>
      )}
    </nav>
  )
}

export default Navbar

