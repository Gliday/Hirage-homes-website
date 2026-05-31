import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, ArrowRight } from 'lucide-react'

const NEIGHBORHOODS = [
  {
    name: 'Kilimani',
    image: '/images/neighborhoods/kilimani.png',
    description: "Nairobi's most cosmopolitan suburb — vibrant dining, top schools, and modern high-rises with stunning city views.",
    listings: 420,
    avgRent: 'KES 55K/mo',
    highlight: 'Most Popular',
  },
  {
    name: 'Kileleshwa',
    image: '/images/neighborhoods/kileleshwa.png',
    description: 'A quiet, leafy neighbourhood favoured by families and expats seeking calm city living with easy access to amenities.',
    listings: 280,
    avgRent: 'KES 42K/mo',
    highlight: 'Expat Favourite',
  },
  {
    name: 'Lavington',
    image: '/images/neighborhoods/lavington.png',
    description: "Prestigious, secure and serene — home to Nairobi's finest villa estates, diplomatic residences, and premium rentals.",
    listings: 190,
    avgRent: 'KES 70K/mo',
    highlight: 'Premium',
  },
]

export default function NeighborhoodSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section id="neighborhoods" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <motion.div
          ref={ref}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div>
            <p className="font-manrope font-bold text-[#c9a84c] text-[11px] tracking-[0.22em] uppercase mb-2">
              Where We Operate
            </p>
            <h2
              className="text-[#0d1f35] font-bold"
              style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              Neighbourhood Spotlight
            </h2>
          </div>
          <p className="text-gray-400 font-inter text-sm max-w-xs text-right hidden sm:block leading-relaxed">
            Based on Argwings Kodhek Rd — centrally placed to serve all key Nairobi suburbs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {NEIGHBORHOODS.map((n, i) => (
            <motion.div
              key={n.name}
              className="relative rounded-3xl overflow-hidden cursor-pointer"
              style={{ height: '500px' }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.14, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.025 }}
            >
              <motion.img
                src={n.image}
                alt={n.name}
                className="absolute inset-0 w-full h-full object-cover"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f35]/96 via-[#0d1f35]/40 to-transparent" />

              {/* BADGE */}
              <div className="absolute top-5 left-5">
                <span className="px-3 py-1.5 rounded-full font-manrope font-bold text-[11px] text-[#0d1f35] bg-[#c9a84c] uppercase tracking-wide shadow-lg">
                  {n.highlight}
                </span>
              </div>

              {/* CONTENT */}
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <div className="flex items-center gap-1.5 text-[#c9a84c] font-manrope text-[12px] font-semibold mb-2">
                  <MapPin size={11} /> Nairobi, Kenya
                </div>
                <h3
                  className="text-white font-bold text-2xl mb-3"
                  style={{ fontFamily: '"Playfair Display", serif' }}
                >
                  {n.name}
                </h3>
                <p className="text-white/60 font-inter text-[13.5px] leading-relaxed mb-5">{n.description}</p>

                <div className="flex items-center gap-6 mb-5">
                  <div>
                    <div className="text-white font-bold font-manrope text-[18px]">{n.listings}</div>
                    <div className="text-white/35 font-manrope text-[10px] uppercase tracking-widest">Listings</div>
                  </div>
                  <div className="w-px h-8 bg-white/12" />
                  <div>
                    <div className="text-white font-bold font-manrope text-[18px]">{n.avgRent}</div>
                    <div className="text-white/35 font-manrope text-[10px] uppercase tracking-widest">Avg Rent</div>
                  </div>
                </div>

                <motion.button
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/15 bg-white/8 backdrop-blur-sm text-white font-manrope font-semibold text-[13px] hover:bg-[#c9a84c] hover:text-[#0d1f35] hover:border-transparent transition-all duration-250"
                  whileTap={{ scale: 0.95 }}
                >
                  Browse Properties <ArrowRight size={13} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
