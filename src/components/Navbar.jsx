import { useState, useEffect } from 'react'
import { navLinks, authorInfo } from '../data'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
      const sections = navLinks.map(link => link.href.replace('#', ''))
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
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const element = document.getElementById(targetId)
    if (element) {
      setIsMobileMenuOpen(false)
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ${
      isScrolled 
        ? 'bg-[#0A0A0F]/95 backdrop-blur-xl border-b border-[#4A90D9]/20' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="flex items-center gap-3 group">
            <div className="w-8 h-8 border-2 border-[#4A90D9]/60 rounded-full flex items-center justify-center animate-clock-glow"
              style={{ boxShadow: '0 0 15px rgba(74,144,217,0.3)' }}>
              <span className="text-[#4A90D9] font-orbitron text-xs font-bold">DH</span>
            </div>
            <span className={`font-rajdhani text-lg font-bold tracking-[0.3em] uppercase transition-colors ${
              isScrolled ? 'text-[#E8F0FF]' : 'text-[#E8F0FF]'
            }`}>
              {authorInfo.name}
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-4 py-2 text-xs tracking-[0.2em] uppercase transition-all duration-500 font-rajdhani font-semibold ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-[#4A90D9]'
                    : 'text-[#8A9BB5] hover:text-[#E8F0FF]'
                }`}
              >
                {link.name}
                {activeSection === link.href.replace('#', '') && (
                  <div className="h-[2px] bg-[#4A90D9] mt-1 shadow-[0_0_10px_rgba(74,144,217,0.5)]"></div>
                )}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="ml-6 px-6 py-2.5 border border-[#4A90D9]/50 text-[#E8F0FF] text-xs tracking-[0.2em] uppercase hover:bg-[#4A90D9]/10 hover:border-[#4A90D9] transition-all duration-500 font-rajdhani font-bold"
              style={{ boxShadow: '0 0 20px rgba(74,144,217,0.15)' }}
            >
              Get the Book
            </a>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-[#E8F0FF] hover:text-[#4A90D9] transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        <div className={`md:hidden transition-all duration-500 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="bg-[#0A0A0F]/98 backdrop-blur-xl border border-[#4A90D9]/20 mt-2 p-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`block px-4 py-3 text-xs tracking-[0.2em] uppercase transition-colors font-rajdhani font-semibold ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-[#4A90D9] bg-[#4A90D9]/10'
                    : 'text-[#8A9BB5] hover:text-[#E8F0FF] hover:bg-[#4A90D9]/5'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="block mt-3 px-4 py-3 border border-[#4A90D9]/50 text-[#E8F0FF] text-center text-xs tracking-[0.2em] uppercase hover:bg-[#4A90D9]/10 transition-all font-rajdhani font-bold"
            >
              Get the Book
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}