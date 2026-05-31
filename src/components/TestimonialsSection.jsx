import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import KenyaAnimationBg from './KenyaAnimationBg'

const TESTIMONIALS = [
  {
    name: 'Sarah Kamau',
    role: 'First-time Home Buyer',
    location: 'Kilimani',
    avatar: '👩🏾',
    rating: 5,
    text: 'Flevian made our home search completely stress-free. She found us the perfect 3-bedroom in Kilimani within two weeks. The process was transparent, efficient, and genuinely caring throughout.',
  },
  {
    name: 'James Odhiambo',
    role: 'Diaspora Investor',
    location: 'Kileleshwa',
    avatar: '👨🏿',
    rating: 5,
    text: "As someone based in the UK, I needed a trustworthy partner on the ground. Hirage Homes exceeded every expectation — verified listings, honest pricing, and professional video walkthroughs.",
  },
  {
    name: 'Amina Wanjiku',
    role: 'Family Relocation',
    location: 'Lavington',
    avatar: '👩🏽',
    rating: 5,
    text: "We were upgrading to a bigger family home and the team guided us through every step with patience and expertise. The best real estate experience we've had in Nairobi. Highly recommended!",
  },
]

export default function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  useEffect(() => {
    const t = setInterval(() => setActive(i => (i + 1) % TESTIMONIALS.length), 5500)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="relative py-24 overflow-hidden" style={{ background: '#0a1a2e' }}>

      {/* ── POST-5th-SCROLL: Kenya animation background ── */}
      <KenyaAnimationBg nightBg={true} />

      {/* Section top edge */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9983a]/25 to-transparent" />

      <div ref={ref} className="relative z-10 max-w-5xl mx-auto px-6 lg:px-10 text-center">

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="font-manrope font-bold text-[#c9983a] text-[11px] tracking-[0.22em] uppercase mb-3">
            Client Stories
          </p>
          <h2
            className="text-white font-bold mb-16"
            style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            What Our Clients Say
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -22 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="max-w-3xl mx-auto"
          >
            <div
              className="rounded-3xl p-10 sm:p-14 text-left relative"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(201,152,58,0.18)',
                backdropFilter: 'blur(12px)',
              }}
            >
              {/* Large decorative quote */}
              <div
                className="text-[#c9983a] text-[6rem] leading-none absolute top-4 left-8 opacity-20 select-none"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                "
              </div>

              {/* ── FIXED: was text-white/78, now higher contrast ── */}
              <p className="text-white/88 font-inter text-[17px] leading-[1.78] mb-9 relative z-10 italic">
                "{TESTIMONIALS[active].text}"
              </p>

              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-4xl">{TESTIMONIALS[active].avatar}</span>
                  <div>
                    <div className="text-white font-bold text-[17px]" style={{ fontFamily: '"Playfair Display", serif' }}>
                      {TESTIMONIALS[active].name}
                    </div>
                    {/* ── FIXED: was text-white/38 ── */}
                    <div className="text-white/60 font-manrope text-[13px]">
                      {TESTIMONIALS[active].role} · {TESTIMONIALS[active].location}
                    </div>
                  </div>
                </div>
                <div className="flex gap-1">
                  {Array.from({ length: TESTIMONIALS[active].rating }).map((_, i) => (
                    <Star key={i} size={15} className="text-[#c9983a] fill-current" />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* CONTROLS */}
        <div className="flex items-center justify-center gap-5 mt-10 relative z-10">
          <motion.button
            onClick={() => setActive(i => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
            className="w-10 h-10 rounded-full flex items-center justify-center border border-white/20 text-white/60 hover:border-[#c9983a]/60 hover:text-[#c9983a] transition-colors"
            whileTap={{ scale: 0.88 }}
          >
            <ChevronLeft size={17} />
          </motion.button>

          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => setActive(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === active ? 'w-7 h-2.5 bg-[#c9983a]' : 'w-2.5 h-2.5 bg-white/25 hover:bg-white/45'
                }`}
                whileTap={{ scale: 0.85 }}
              />
            ))}
          </div>

          <motion.button
            onClick={() => setActive(i => (i + 1) % TESTIMONIALS.length)}
            className="w-10 h-10 rounded-full flex items-center justify-center border border-white/20 text-white/60 hover:border-[#c9983a]/60 hover:text-[#c9983a] transition-colors"
            whileTap={{ scale: 0.88 }}
          >
            <ChevronRight size={17} />
          </motion.button>
        </div>
      </div>
    </section>
  )
}
