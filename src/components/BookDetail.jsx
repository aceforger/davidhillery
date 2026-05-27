import { book } from '../data'

export default function BookDetail() {
  return (
    <section id="book" className="py-24 bg-[#0A0A0F] smoke-bg relative overflow-hidden">
      {/* Stars */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.3 + 0.05
            }}
          ></div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[#4A90D9] text-xs tracking-[0.3em] uppercase font-orbitron">The Book</span>
          <h2 className="text-5xl md:text-6xl font-cinzel font-bold text-[#E8F0FF] mt-4 mb-6">
            {book.title}
          </h2>
          <p className="text-[#8A9BB5] text-lg font-rajdhani italic">{book.tagline}</p>
          <div className="w-20 h-[2px] bg-[#4A90D9] mx-auto mt-6"
            style={{ boxShadow: '0 0 15px rgba(74,144,217,0.5)' }}></div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start max-w-5xl mx-auto">
          {/* Book Cover */}
          <div className="relative mx-auto max-w-sm">
            <div className="relative bg-[#0A0A0F] shadow-2xl border border-[#4A90D9]/20 overflow-hidden"
              style={{ boxShadow: '0 0 60px rgba(74,144,217,0.15)' }}>
              <div className="aspect-[3/4] bg-[#12121F]">
                <img
                  src={book.coverImage}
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
                      </div>
                    `
                  }}
                />
              </div>
            </div>
          </div>

          {/* Book Details */}
          <div className="space-y-6">
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1 bg-[#4A90D9]/10 text-[#4A90D9] text-xs font-orbitron tracking-wider border border-[#4A90D9]/20">{book.genre}</span>
              <span className="px-3 py-1 bg-[#4A90D9]/10 text-[#4A90D9] text-xs font-orbitron tracking-wider border border-[#4A90D9]/20">{book.pages}</span>
              <span className="px-3 py-1 bg-[#4A90D9]/10 text-[#4A90D9] text-xs font-orbitron tracking-wider border border-[#4A90D9]/20">{book.series}</span>
            </div>

            <p className="text-[#8A9BB5] text-lg leading-relaxed font-rajdhani">
              {book.description}
            </p>

            <div className="border border-[#4A90D9]/20 p-4"
              style={{ boxShadow: '0 0 20px rgba(74,144,217,0.08)' }}>
              <p className="text-[#4A90D9] text-xs font-orbitron tracking-wider">{book.publisher}</p>
            </div>

            <a
              href="#contact"
              className="inline-block px-8 py-4 bg-[#4A90D9]/10 border border-[#4A90D9]/50 text-[#E8F0FF] font-bold hover:bg-[#4A90D9]/20 hover:border-[#4A90D9] transition-all duration-500 font-rajdhani tracking-[0.2em] uppercase"
              style={{ boxShadow: '0 0 30px rgba(74,144,217,0.15)' }}
            >
              Order This Book
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}