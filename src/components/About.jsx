import { authorInfo } from '../data'

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#0E0E1A] smoke-bg relative overflow-hidden">
      {/* Stars */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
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
          <span className="text-[#4A90D9] text-xs tracking-[0.3em] uppercase font-orbitron">The Author</span>
          <h2 className="text-5xl md:text-6xl font-cinzel font-bold text-[#E8F0FF] mt-4 mb-6">
            {authorInfo.name}
          </h2>
          <div className="w-20 h-[2px] bg-[#4A90D9] mx-auto"
            style={{ boxShadow: '0 0 15px rgba(74,144,217,0.5)' }}></div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start max-w-5xl mx-auto">
          {/* Author Placeholder */}
          <div className="relative max-w-[250px] mx-auto">
            <div className="aspect-square bg-[#12121F] border border-[#4A90D9]/20 flex items-center justify-center"
              style={{ boxShadow: '0 0 40px rgba(74,144,217,0.1)' }}>
              <div className="text-center p-8">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full border-2 border-[#4A90D9]/40 flex items-center justify-center animate-clock-glow">
                  <span className="text-4xl font-orbitron text-[#4A90D9]">DH</span>
                </div>
                <p className="text-[#8A9BB5] font-rajdhani text-sm tracking-wider">{authorInfo.name}</p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <p className="text-[#8A9BB5] text-lg leading-relaxed font-rajdhani">
              {authorInfo.bio}
            </p>

            <div className="border border-[#4A90D9]/20 p-6"
              style={{ boxShadow: '0 0 30px rgba(74,144,217,0.08)' }}>
              <p className="text-[#4A90D9] text-xs tracking-[0.2em] uppercase font-orbitron mb-3">Writing Style</p>
              <p className="text-[#E8F0FF]/80 font-rajdhani leading-relaxed">{authorInfo.style}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              {authorInfo.roles.map((role, i) => (
                <span key={i} className="px-4 py-2 bg-[#4A90D9]/5 border border-[#4A90D9]/20 text-[#4A90D9] text-xs font-orbitron tracking-wider">
                  {role}
                </span>
              ))}
            </div>

            <a
              href={`mailto:${authorInfo.email}`}
              className="inline-block px-8 py-4 bg-[#4A90D9]/10 border border-[#4A90D9]/50 text-[#E8F0FF] font-bold hover:bg-[#4A90D9]/20 hover:border-[#4A90D9] transition-all duration-500 font-rajdhani tracking-[0.2em] uppercase"
              style={{ boxShadow: '0 0 30px rgba(74,144,217,0.15)' }}
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}