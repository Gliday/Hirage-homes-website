import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ShieldCheck, MapPin, Users, DollarSign } from 'lucide-react'

const FEATURES = [
  {
    num: '01',
    icon: ShieldCheck,
    title: 'Verified Listings',
    description: 'Every property is personally visited and confirmed by our team before it appears on our platform. Zero fake listings — guaranteed.',
  },
  {
    num: '02',
    icon: MapPin,
    title: 'Prime Nairobi Locations',
    description: 'Curated properties in Kilimani, Kileleshwa, Lavington, Westlands, Karen, and Runda — where you actually want to be.',
  },
  {
    num: '03',
    icon: Users,
    title: 'Expert Guidance',
    description: 'Flevian and our team bring 8+ years of Nairobi real estate knowledge. We know every neighbourhood, price trend, and hidden gem.',
  },
  {
    num: '04',
    icon: DollarSign,
    title: 'Transparent Pricing',
    description: 'No hidden fees. No surprises at signing. The price you see is the price you pay — we keep everything clear and honest.',
  },
]

function MaskReveal({ children, delay = 0, isInView }) {
  return (
    <div style={{ overflow: 'hidden' }}>
      <motion.div
        initial={{ y: '110%' }}
        animate={isInView ? { y: '0%' } : {}}
        transition={{ duration: 0.78, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  )
}

export default function WhySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section id="why" style={{ background: '#F6EFE6' }} className="overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-24 lg:py-32">

        {/* Top row: header left + overline right */}
        <div ref={ref} className="grid lg:grid-cols-2 gap-10 lg:gap-20 mb-20 lg:mb-28 items-end">

          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="block w-10 h-px bg-[#D6A84F]" />
              <span className="font-manrope font-bold text-[#D6A84F] text-[11px] tracking-[0.26em] uppercase">
                Why Hirage Homes
              </span>
            </div>

            <MaskReveal delay={0.08} isInView={isInView}>
              <h2
                className="text-[#16213E] font-bold"
                style={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize: 'clamp(2.4rem, 5vw, 4rem)',
                  lineHeight: 1.1,
                }}
              >
                Real Estate,<br />Done Right.
              </h2>
            </MaskReveal>
          </div>

          <motion.p
            className="text-gray-500 font-inter text-[16px] leading-[1.8] lg:pt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.7 }}
          >
            We go beyond listings — guiding you every step of the way, from first search to getting the keys. Here's what sets us apart.
          </motion.p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#E8DFD3]">
          {FEATURES.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.div
                key={i}
                className="relative bg-[#F6EFE6] p-10 lg:p-14 group overflow-hidden cursor-default"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.6 }}
                whileHover={{ backgroundColor: '#fff' }}
              >
                {/* Background oversized number */}
                <div
                  className="absolute select-none pointer-events-none"
                  style={{
                    fontFamily: '"Playfair Display", serif',
                    fontSize: 'clamp(7rem, 14vw, 11rem)',
                    fontWeight: 900,
                    color: 'rgba(214,168,79,0.08)',
                    top: '-0.1em',
                    right: '-0.05em',
                    lineHeight: 1,
                    transition: 'color 0.4s ease',
                  }}
                >
                  {f.num}
                </div>

                {/* Icon circle */}
                <motion.div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-10"
                  style={{ background: '#16213E' }}
                  whileHover={{ scale: 1.08, rotate: 3 }}
                  transition={{ duration: 0.25 }}
                >
                  <Icon size={20} className="text-[#D6A84F]" />
                </motion.div>

                {/* Number label */}
                <div className="font-manrope font-bold text-[#D6A84F] text-[11px] tracking-[0.22em] uppercase mb-3">
                  {f.num}
                </div>

                {/* Title */}
                <h3
                  className="text-[#16213E] font-bold text-[22px] mb-5"
                  style={{ fontFamily: '"Playfair Display", serif' }}
                >
                  {f.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500 font-inter text-[14.5px] leading-[1.85] relative z-10">
                  {f.description}
                </p>

                {/* Bottom gold accent line */}
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-[#D6A84F]"
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
