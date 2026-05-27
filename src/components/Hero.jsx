import { authorInfo, book } from '../data'

export default function Hero() {
  const handleScroll = (e, href) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center bg-[#0A0A0F] relative overflow-hidden">
      {/* Cosmic background */}
      <div className="absolute inset-0 smoke-bg"></div>
      
      {/* Glowing clock face */}
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] -translate-y-1/2 translate-x-1/4">
        <div className="w-full h-full rounded-full border-2 border-[#4A90D9]/10 animate-clock-glow"
          style={{ boxShadow: '0 0 80px rgba(74,144,217,0.1), inset 0 0 80px rgba(74,144,217,0.05)' }}>
        </div>
        <div className="absolute inset-20 rounded-full border border-[#4A90D9]/5"></div>
      </div>

      {/* Stars */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.1,
              animation: `pulse ${2 + Math.random() * 3}s ease-in-out infinite`
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32 w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Author Introduction */}
          <div className="text-center md:text-left animate-strike">
            <div className="inline-block border border-[#4A90D9]/30 px-4 py-2 mb-8"
              style={{ boxShadow: '0 0 20px rgba(74,144,217,0.1)' }}>
              <span className="text-[#4A90D9] text-xs tracking-[0.3em] uppercase font-orbitron">Author & Storyteller</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-cinzel font-bold text-[#E8F0FF] mb-6 leading-tight">
              {authorInfo.name}
            </h1>

            <div className="w-24 h-[2px] bg-gradient-to-r from-[#4A90D9] to-transparent mb-8 mx-auto md:mx-0"
              style={{ boxShadow: '0 0 10px rgba(74,144,217,0.5)' }}></div>

            <p className="text-lg text-[#8A9BB5] mb-6 font-rajdhani leading-relaxed max-w-lg mx-auto md:mx-0">
              Crafting intense, action-packed thrillers where martial arts discipline meets suspenseful storytelling. Creating multi-dimensional characters who face overwhelming odds with courage and faith.
            </p>

            <div className="flex items-center gap-4 mb-8 justify-center md:justify-start">
              {authorInfo.roles.map((role, i) => (
                <span key={i} className="text-xs text-[#4A90D9] font-orbitron tracking-wider px-3 py-1 border border-[#4A90D9]/20">
                  {role}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="#about"
                onClick={(e) => handleScroll(e, '#about')}
                className="px-8 py-4 bg-[#4A90D9]/10 border border-[#4A90D9]/50 text-[#E8F0FF] font-bold hover:bg-[#4A90D9]/20 hover:border-[#4A90D9] transition-all duration-500 font-rajdhani tracking-[0.2em] uppercase text-center"
                style={{ boxShadow: '0 0 30px rgba(74,144,217,0.15)' }}
              >
                About the Author
              </a>
              <a
                href="#book"
                onClick={(e) => handleScroll(e, '#book')}
                className="px-8 py-4 border border-[#8A9BB5]/20 text-[#8A9BB5] font-semibold hover:border-[#E8F0FF] hover:text-[#E8F0FF] transition-all duration-500 font-rajdhani tracking-[0.2em] uppercase text-center"
              >
                The Book
              </a>
            </div>
          </div>

          {/* Book Cover */}
          <div className="relative mx-auto max-w-sm">
            <div className="relative animate-clock-glow">
              <div className="relative bg-[#0A0A0F] shadow-2xl border border-[#4A90D9]/20 overflow-hidden"
                style={{ boxShadow: '0 0 60px rgba(74,144,217,0.15)' }}>
                <div className="aspect-[3/4] bg-[#12121F]">
                  <img
                    src="/images/second.jpg"
                    alt={book.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.parentElement.classList.add('flex', 'items-center', 'justify-center')
                      e.target.parentElement.innerHTML = `
                        <div class="text-center p-12">
                          <div class="w-24 h-24 mx-auto mb-6 rounded-full border-2 border-[#4A90D9]/40 flex items-center justify-center animate-clock-glow">
                            <span class="text-4xl font-orbitron text-[#4A90D9]">🕐</span>
                          </div>
                          <p class="text-2xl font-cinzel font-bold text-[#E8F0FF]">${book.title}</p>
                          <p class="text-[#4A90D9] text-sm mt-3 font-orbitron tracking-wider">Cover coming soon</p>
                        </div>
                      `
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}