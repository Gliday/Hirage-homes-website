import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, ArrowRight, Heart, FileText } from 'lucide-react'

const PROPERTIES = [
  {
    id: 1, image: '/images/properties/prop1.png', type: 'Buy',
    price: 'KES 18.5M', period: '', title: 'Balozi Suites',
    location: 'Nairobi', beds: 3, baths: 2, sqm: 180,
    badge: 'Brochure Available',
    brochure: '/brochures/balozi-suites.pdf',
  },
  {
    id: 2, image: '/images/properties/next-apts.jpg', type: 'Buy',
    price: 'KES 12.5M', period: '', title: 'NEXT Apartments',
    location: 'Nairobi', beds: 2, baths: 2, sqm: 110,
    badge: 'New Launch',
    brochure: null,
  },
  {
    id: 3, image: '/images/properties/prop3.png', type: 'Rent',
    price: 'KES 42,000', period: '/mo', title: 'Crystal Oak',
    location: 'Kileleshwa, Nairobi', beds: 3, baths: 2, sqm: 175,
    badge: 'Brochure Available',
    brochure: '/brochures/crystal-oak.pdf',
  },
  {
    id: 4, image: '/images/properties/prop4.png', type: 'Buy',
    price: 'KES 9.8M', period: '', title: 'Karura View Apartments',
    location: 'Runda, Nairobi', beds: 4, baths: 3, sqm: 260,
    badge: 'Brochure Available',
    brochure: '/brochures/karura-view.pdf',
  },
  {
    id: 5, image: '/images/properties/prop2.png', type: 'Buy',
    price: 'KES 15M', period: '', title: 'Astana',
    location: 'Westlands, Nairobi', beds: 3, baths: 3, sqm: 200,
    badge: 'Catalogue',
    brochure: '/brochures/catalogue-astana.pdf',
  },
  {
    id: 6, image: '/images/properties/prop5.png', type: 'Buy',
    price: 'KES 22M', period: '', title: 'Kego Plaza 2',
    location: 'Nairobi CBD', beds: 0, baths: 0, sqm: 350,
    badge: 'Commercial',
    brochure: '/brochures/kego-plaza-2.pdf',
  },
]

export default function FeaturedListings() {
  const [filter, setFilter] = useState('All')
  const [liked, setLiked] = useState({})
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.08 })

  const filtered = filter === 'All' ? PROPERTIES : PROPERTIES.filter(p => p.type === filter)

  return (
    <section id="listings" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* HEADER */}
        <motion.div
          ref={ref}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
          initial={{ opacity: 0, y: 35 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div>
            <p className="font-manrope font-bold text-[#c9a84c] text-[11px] tracking-[0.22em] uppercase mb-2">
              Handpicked For You
            </p>
            <h2
              className="text-[#0d1f35] font-bold leading-tight"
              style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem, 4vw, 2.9rem)' }}
            >
              Featured Properties
            </h2>
          </div>
          <div className="flex items-center gap-1.5 bg-gray-100 rounded-xl p-1.5 shrink-0">
            {['All', 'Rent', 'Buy'].map((f) => (
              <motion.button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-5 py-2 rounded-lg font-manrope font-semibold text-[13px] transition-all ${
                  filter === f ? 'bg-[#0d1f35] text-white shadow-md' : 'text-gray-400 hover:text-gray-700'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                {f}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((prop, i) => (
            <motion.div
              key={prop.id}
              className="group rounded-2xl overflow-hidden bg-white border border-gray-100/80 shadow-[0_2px_24px_rgba(0,0,0,0.07)] hover:shadow-[0_20px_64px_rgba(13,31,53,0.14)] transition-shadow duration-500 cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8 }}
            >
              {/* IMAGE */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={prop.image}
                  alt={prop.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />

                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-manrope font-bold ${
                      prop.type === 'Rent' ? 'bg-[#0d1f35] text-white' : 'bg-[#c9a84c] text-[#0d1f35]'
                    }`}
                  >
                    {prop.type}
                  </span>
                  {prop.badge && (
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-manrope font-bold bg-white/90 text-[#0d1f35] shadow-sm backdrop-blur-sm">
                      {prop.badge}
                    </span>
                  )}
                </div>

                <motion.button
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md"
                  whileTap={{ scale: 0.82 }}
                  onClick={(e) => { e.stopPropagation(); setLiked(p => ({ ...p, [prop.id]: !p[prop.id] })) }}
                >
                  <Heart size={14} className={liked[prop.id] ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
                </motion.button>
              </div>

              {/* BODY */}
              <div className="p-5">
                <div className="flex items-center gap-1.5 text-[#c9a84c] font-manrope text-[12px] font-bold mb-1.5">
                  <MapPin size={11} />
                  {prop.location}
                </div>
                <h3
                  className="text-[#0d1f35] font-bold text-[17px] mb-3"
                  style={{ fontFamily: '"Playfair Display", serif' }}
                >
                  {prop.title}
                </h3>

                {prop.beds > 0 ? (
                  <div className="flex items-center gap-3 text-gray-400 font-manrope text-[13px] mb-4 pb-4 border-b border-gray-100">
                    <span>{prop.beds} BD</span>
                    <span className="w-px h-3.5 bg-gray-200" />
                    <span>{prop.baths} BA</span>
                    <span className="w-px h-3.5 bg-gray-200" />
                    <span>{prop.sqm} m²</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 text-gray-400 font-manrope text-[13px] mb-4 pb-4 border-b border-gray-100">
                    <span>{prop.sqm} m² floor space</span>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[#0d1f35] font-bold text-[18px]" style={{ fontFamily: '"Playfair Display", serif' }}>
                      {prop.price}
                    </span>
                    {prop.period && <span className="text-gray-400 font-manrope text-sm">{prop.period}</span>}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {prop.brochure && (
                      <motion.a
                        href={prop.brochure}
                        download
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1 px-3 py-2 rounded-xl bg-gray-100 text-gray-500 hover:bg-[#c9a84c]/15 hover:text-[#c9a84c] font-manrope font-semibold text-[12px] transition-colors"
                        whileTap={{ scale: 0.92 }}
                        title="Download Brochure"
                      >
                        <FileText size={13} />
                        PDF
                      </motion.a>
                    )}
                    <motion.button
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0d1f35] text-white font-manrope font-semibold text-[13px]"
                      whileHover={{ backgroundColor: '#c9a84c', color: '#0d1f35' }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      View <ArrowRight size={12} />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* VIEW ALL */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-[#0d1f35] text-[#0d1f35] font-manrope font-bold text-sm hover:bg-[#0d1f35] hover:text-white transition-all duration-300"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            View All Listings <ArrowRight size={15} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
