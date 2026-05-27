import { reviews } from '../data'

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-[#0A0A0F] smoke-bg relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[#4A90D9] text-xs tracking-[0.3em] uppercase font-orbitron">Reviews</span>
          <h2 className="text-4xl md:text-5xl font-cinzel font-bold text-[#E8F0FF] mt-4 mb-6">
            What Readers Say
          </h2>
          <div className="w-16 h-[2px] bg-[#4A90D9] mx-auto"
            style={{ boxShadow: '0 0 10px rgba(74,144,217,0.5)' }}></div>
        </div>

        {reviews.map((review) => (
          <div key={review.id} className="bg-[#12121F] border border-[#4A90D9]/20 p-8 hover:border-[#4A90D9]/40 transition-all"
            style={{ boxShadow: '0 0 40px rgba(74,144,217,0.08)' }}>
            <div className="flex items-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-[#4A90D9]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
              <span className="ml-2 text-[#E8F0FF] font-cinzel font-bold text-lg">{review.headline}</span>
            </div>

            <p className="text-[#8A9BB5] text-base leading-relaxed mb-6 font-rajdhani">
              "{review.text}"
            </p>

            <div className="border-t border-[#4A90D9]/10 pt-4 flex items-center justify-between">
              <div>
                <p className="text-[#E8F0FF] font-orbitron font-bold tracking-wider text-sm">{review.name}</p>
                <div className="flex items-center gap-2 text-xs text-[#8A9BB5]/60 font-rajdhani mt-1">
                  <span>{review.date}</span>
                  <span>·</span>
                  <span>{review.format}</span>
                  {review.verified && (
                    <>
                      <span>·</span>
                      <span className="text-[#4A90D9]">✓ Verified Purchase</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}