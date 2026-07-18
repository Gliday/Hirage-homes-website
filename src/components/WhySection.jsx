import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ShieldCheck, MapPin, Users, DollarSign } from 'lucide-react'

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Verified Listings',
    description: 'Every property is personally visited and confirmed by our team before it appears on our platform. Zero fake listings — guaranteed.',
    dark: true,
  },
  {
    icon: MapPin,
    title: 'Prime Nairobi Locations',
    description: 'Curated properties in Kilimani, Kileleshwa, Lavington, Westlands, Karen, and Runda — where you actually want to be.',
    dark: false,
  },
  {
    icon: Users,
    title: 'Expert Guidance',
    description: 'Flevian and our team bring 8+ years of Nairobi real estate knowledge. We know every neighbourhood, price trend, and hidden gem.',
    dark: true,
  },
  {
    icon: DollarSign,
    title: 'Transparent Pricing',
    description: 'No hidden fees. No surprises at signing. The price you see is the price you pay — we keep everything clear and honest.',
    dark: false,
  },
]

export default function WhySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.12 })

  return (
    <section id="why" className="py-24" style={{ background: '#F6EFE6' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <motion.div
          ref={ref}
          className="text-center max-w-xl mx-auto mb-16"
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="font-manrope font-bold text-[#D6A84F] text-[11px] tracking-[0.22em] uppercase mb-3">
            Why Hirage Homes
          </p>
          <h2
            className="text-[#16213E] font-bold mb-4"
            style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Real Estate, Done Right
          </h2>
          <p className="text-gray-500 font-inter text-[15.5px] leading-relaxed">
            We go beyond listings — guiding you every step of the way, from first search to getting the keys.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.div
                key={i}
                className="group p-8 rounded-2xl bg-white border border-transparent hover:border-[#D6A84F]/25 shadow-[0_2px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_14px_48px_rgba(22,33,62,0.11)] transition-all duration-400"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
              >
                <motion.div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300"
                  style={{ background: f.dark ? '#16213E' : 'rgba(214,168,79,0.12)' }}
                  whileHover={{ scale: 1.1, rotate: 4 }}
                  transition={{ duration: 0.28 }}
                >
                  <Icon size={22} className="text-[#D6A84F]" />
                </motion.div>
                <h3
                  className="text-[#16213E] font-bold text-[18px] mb-3"
                  style={{ fontFamily: '"Playfair Display", serif' }}
                >
                  {f.title}
                </h3>
                <p className="text-gray-500 font-inter text-[14px] leading-relaxed">{f.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
