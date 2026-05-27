import { authorInfo, navLinks } from '../data'

export default function Footer() {
  const handleScroll = (e, href) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <footer className="bg-[#06060F] text-[#E8F0FF]">
      {/* Launch Portal */}
      <div className="border-b border-[#4A90D9]/10">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-lg font-orbitron font-bold tracking-wider mb-1">Ready to Publish?</h3>
              <p className="text-[#8A9BB5] text-sm font-rajdhani">Access the go-live portal for your book</p>
            </div>
            <a
              href="https://buy.stripe.com/7sY5kEdVm6vNfRU8Ey2kw07"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 text-[#0A0A0F] font-bold text-sm hover:from-yellow-300 hover:via-yellow-200 hover:to-yellow-400 transition-all shadow-lg overflow-hidden font-orbitron tracking-wider"
              style={{ boxShadow: '0 0 30px rgba(234,179,8,0.2)' }}
            >
              <span className="relative z-10 flex items-center gap-2">
                🚀 Launch & Go-Live Portal
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 border-2 border-[#4A90D9]/40 rounded-full flex items-center justify-center"
                style={{ boxShadow: '0 0 15px rgba(74,144,217,0.2)' }}>
                <span className="text-[#4A90D9] font-orbitron text-xs font-bold">DH</span>
              </div>
              <p className="text-lg font-orbitron font-bold tracking-wider">{authorInfo.name}</p>
            </div>
            <p className="text-[#8A9BB5] text-sm font-rajdhani leading-relaxed">
              Author of action-packed thrillers blending martial arts discipline with suspenseful storytelling.
            </p>
          </div>

          <div>
            <h4 className="font-orbitron text-sm tracking-wider mb-4 text-[#4A90D9]">Navigation</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    className="text-[#8A9BB5] hover:text-[#E8F0FF] transition-colors text-sm font-rajdhani tracking-wider"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-orbitron text-sm tracking-wider mb-4 text-[#4A90D9]">Contact</h4>
            <a
              href={`mailto:${authorInfo.email}`}
              className="text-[#8A9BB5] hover:text-[#E8F0FF] transition-colors text-sm font-rajdhani"
            >
              {authorInfo.email}
            </a>
          </div>
        </div>

        <div className="border-t border-[#4A90D9]/10 mt-12 pt-8 text-center">
          <p className="text-[#8A9BB5]/40 text-xs font-rajdhani tracking-wider">
            &copy; {new Date().getFullYear()} {authorInfo.name}
          </p>
        </div>
      </div>
    </footer>
  )
}