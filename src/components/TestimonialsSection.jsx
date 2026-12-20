import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Star } from 'lucide-react'
import KenyaAnimationBg from './KenyaAnimationBg'

const TESTIMONIALS = [
  {
    name: 'Sarah Kamau',
    role: 'First-time Home Buyer',
    location: 'Kilimani',
    initials: 'SK',
    rating: 5,
    text: 'Flevian made our home search completely stress-free. She found us the perfect 3-bedroom in Kilimani within two weeks. The process was transparent, efficient, and genuinely caring throughout.',
  },
  {
    name: 'James Odhiambo',
    role: 'Diaspora Investor',
    location: 'Kileleshwa',
    initials: 'JO',
    rating: 5,
    text: "As someone based in the UK, I needed a trustworthy partner on the ground. Hirage Homes exceeded every expectation — verified listings, honest pricing, and professional video walkthroughs.",
  },
  {
    name: 'Amina Wanjiku',
    role: 'Family Relocation',
    location: 'Lavington',
    initials: 'AW',
    rating: 5,
    text: "We were upgrading to a bigger family home and the team guided us through every step with patience and expertise. The best real estate experience we've had in Nairobi. Highly recommended!",
  },
]

export default function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.15 })

  useEffect(() => {
    const t = setInterval(() => setActive(i => (i + 1) % TESTIMONIALS.length), 6000)
    return () => clearInterval(t)
  }, [])

  const t = TESTIMONIALS[active]

  return (
    <section className="relative pt-32 pb-24 overflow-hidden" style={{ background: '#111B30' }}>

      <KenyaAnimationBg nightBg={true} />

      {/* Top rule */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D6A84F]/25 to-transparent" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">

        {/* Header */}
        <motion.div
          className="flex items-center gap-4 mb-16"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="block w-10 h-px bg-[#D6A84F]" />
          <span className="font-manrope font-bold text-[#D6A84F] text-[11px] tracking-[0.26em] uppercase">
            Client Stories
          </span>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">

          {/* Left: heading + controls */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.7 }}
          >
            <h2
              className="text-white font-bold mb-10"
              style={{
                fontFamily: '"Playfair Display", serif',
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                lineHeight: 1.1,
              }}
            >
              What Our<br />Clients Say
            </h2>

            {/* Client dots */}
            <div className="space-y-4">
              {TESTIMONIALS.map((item, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="flex items-center gap-4 w-full text-left group"
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-manrope font-bold text-[13px] transition-all duration-300 shrink-0"
                    style={{
                      background: i === active ? '#D6A84F' : 'rgba(255,255,255,0.08)',
                      color:      i === active ? '#16213E' : 'rgba(255,255,255,0.5)',
                    }}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <div
                      className="font-manrope font-semibold text-[13px] transition-colors"
                      style={{ color: i === active ? '#fff' : 'rgba(255,255,255,0.4)' }}
                    >
                      {item.name}
                    </div>
                    <div className="font-manrope text-[11.5px] text-white/30">{item.location}</div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right: quote card */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -16, filter: 'blur(2px)' }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                <div
                  className="rounded-3xl p-10 lg:p-14 relative"
                  style={{
                    background: 'rgba(22,33,62,0.6)',
                    border: '1px solid rgba(214,168,79,0.22)',
                    backdropFilter: 'blur(20px)',
                    boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
                  }}
                >
                  {/* Large decorative quote */}
                  <div
                    className="text-[#D6A84F] absolute top-6 left-8 opacity-15 select-none leading-none"
                    style={{ fontFamily: '"Playfair Display", serif', fontSize: '7rem' }}
                  >
                    "
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={14} className="text-[#D6A84F] fill-current" />
                    ))}
                  </div>

                  {/* Quote text */}
                  <p
                    className="text-white/90 font-inter leading-[1.92] mb-10 relative z-10 italic"
                    style={{ fontSize: 'clamp(1.05rem, 1.9vw, 1.2rem)' }}
                  >
                    "{t.text}"
                  </p>

                  {/* Client info */}
                  <div className="flex items-center gap-4">
                    <div
                      className="w-11 h-11 rounded-full flex items-center justify-center font-manrope font-bold text-[14px] shrink-0"
                      style={{ background: '#D6A84F', color: '#16213E' }}
                    >
                      {t.initials}
                    </div>
                    <div>
                      <div
                        className="text-white font-bold text-[16px]"
                        style={{ fontFamily: '"Playfair Display", serif' }}
                      >
                        {t.name}
                      </div>
                      <div className="text-white/55 font-manrope text-[12.5px]">
                        {t.role} · {t.location}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
