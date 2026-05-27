import { contactInfo, authorInfo, book } from '../data'

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#0E0E1A] relative overflow-hidden">
      <div className="absolute inset-0 smoke-bg"></div>

      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        <span className="text-[#4A90D9] text-xs tracking-[0.3em] uppercase font-orbitron">Contact</span>
        <h2 className="text-4xl md:text-5xl font-cinzel font-bold text-[#E8F0FF] mt-4 mb-8">
          Get the Book
        </h2>
        <div className="w-16 h-[2px] bg-[#4A90D9] mx-auto mb-10"
          style={{ boxShadow: '0 0 10px rgba(74,144,217,0.5)' }}></div>

        <p className="text-[#8A9BB5] text-lg mb-12 max-w-md mx-auto font-rajdhani">
          Contact {authorInfo.firstName} to order your copy of "{book.title}"
        </p>

        <div className="bg-[#12121F] border border-[#4A90D9]/20 p-10 inline-block"
          style={{ boxShadow: '0 0 60px rgba(74,144,217,0.1)' }}>
          <div className="w-16 h-16 mx-auto mb-6 rounded-full border-2 border-[#4A90D9]/40 flex items-center justify-center animate-clock-glow">
            <span className="text-2xl font-orbitron text-[#4A90D9]">🕐</span>
          </div>

          <a
            href={`mailto:${contactInfo.email}`}
            className="inline-flex items-center gap-3 px-10 py-5 bg-[#4A90D9]/10 border border-[#4A90D9]/50 text-[#E8F0FF] font-bold hover:bg-[#4A90D9]/20 hover:border-[#4A90D9] transition-all duration-500 text-lg font-rajdhani tracking-[0.15em] uppercase"
            style={{ boxShadow: '0 0 40px rgba(74,144,217,0.15)' }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            {contactInfo.email}
          </a>
        </div>
      </div>
    </section>
  )
}