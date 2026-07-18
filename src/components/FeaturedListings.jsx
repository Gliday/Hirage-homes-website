import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, ArrowRight, Heart, FileText } from 'lucide-react'
import { asset } from '../assetUrl'

const PROPERTIES = [
  {
    id: 1, image: asset('/images/properties/prop1.png'), type: 'Buy',
    price: 'KES 18.5M', period: '', title: 'Balozi Suites',
    location: 'Kilimani, Nairobi', beds: 3, baths: 2, sqm: 180,
    badge: 'Featured',
    brochure: asset('/brochures/balozi-suites.pdf'),
  },
  {
    id: 2, image: asset('/images/properties/next-apts.jpg'), type: 'Buy',
    price: 'KES 12.5M', period: '', title: 'NEXT Apartments',
    location: 'Embakasi, Nairobi', beds: 2, baths: 2, sqm: 110,
    badge: 'New Launch',
    brochure: null,
  },
  {
    id: 3, image: asset('/images/properties/prop3.png'), type: 'Rent',
    price: 'KES 42,000', period: '/mo', title: 'Crystal Oak',
    location: 'Kileleshwa, Nairobi', beds: 3, baths: 2, sqm: 175,
    badge: 'Brochure',
    brochure: asset('/brochures/crystal-oak.pdf'),
  },
  {
    id: 4, image: asset('/images/properties/prop4.png'), type: 'Buy',
    price: 'KES 9.8M', period: '', title: 'Karura View',
    location: 'Runda, Nairobi', beds: 4, baths: 3, sqm: 260,
    badge: 'Brochure',
    brochure: asset('/brochures/karura-view.pdf'),
  },
  {
    id: 5, image: asset('/images/properties/prop2.png'), type: 'Buy',
    price: 'KES 15M', period: '', title: 'Astana',
    location: 'Westlands, Nairobi', beds: 3, baths: 3, sqm: 200,
    badge: 'Catalogue',
    brochure: asset('/brochures/catalogue-astana.pdf'),
  },
  {
    id: 6, image: asset('/images/properties/prop5.png'), type: 'Buy',
    price: 'KES 22M', period: '', title: 'Kego Plaza 2',
    location: 'Nairobi CBD', beds: 0, baths: 0, sqm: 350,
    badge: 'Commercial',
    brochure: asset('/brochures/kego-plaza-2.pdf'),
  },
]

export default function FeaturedListings() {
  const [filter, setFilter] = useState('All')
  const [liked, setLiked] = useState({})
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.08 })

  const filtered = filter === 'All' ? PROPERTIES : PROPERTIES.filter(p => p.type === filter)

  return (
    <section id="listings" className="py-24 relative overflow-hidden" style={{ background: '#F6EFE6' }}>

      {/* ─── DECORATIVE BACKGROUND ─── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="propDots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.2" fill="#D6A84F" fillOpacity="0.14" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#propDots)" />
        </svg>
        <div className="absolute -top-40 -right-40 w-[580px] h-[580px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(214,168,79,0.10) 0%, transparent 65%)' }} />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(22,33,62,0.055) 0%, transparent 65%)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">

        {/* HEADER */}
        <motion.div
          ref={ref}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
          initial={{ opacity: 0, y: 35 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div>
            <p className="font-manrope font-bold text-[#D6A84F] text-[11px] tracking-[0.22em] uppercase mb-2">
              Handpicked For You
            </p>
            <h2
              className="text-[#16213E] font-bold leading-tight"
              style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem, 4vw, 2.9rem)' }}
            >
              Featured Properties
            </h2>
          </div>

          {/* ZILLOW-STYLE UNDERLINE FILTER TABS */}
          <div className="flex items-center border-b-2 border-gray-200 shrink-0">
            {['All', 'Rent', 'Buy'].map((f) => (
              <motion.button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-7 py-2.5 relative font-manrope font-semibold text-[14px] transition-colors ${
                  filter === f ? 'text-[#16213E]' : 'text-gray-400 hover:text-gray-600'
                }`}
                whileTap={{ scale: 0.94 }}
              >
                {f}
                {filter === f && (
                  <motion.div
                    layoutId="filterUnderline"
                    className="absolute bottom-[-2px] left-0 right-0 h-[2.5px] bg-[#D6A84F] rounded-full"
                    transition={{ type: 'spring', bounce: 0.18, duration: 0.4 }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* PROPERTY GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((prop, i) => (
            <motion.div
              key={prop.id}
              className="group rounded-3xl overflow-hidden bg-white shadow-[0_4px_28px_rgba(0,0,0,0.08)] hover:shadow-[0_28px_72px_rgba(22,33,62,0.16)] transition-all duration-500 cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -10 }}
            >
              {/* IMAGE */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={prop.image}
                  alt={prop.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />

                {/* Badges */}
                <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
                  <span
                    className={`px-3 py-1 rounded-full text-[11.5px] font-manrope font-bold shadow-sm ${
                      prop.type === 'Rent'
                        ? 'bg-[#16213E] text-white'
                        : 'bg-[#D6A84F] text-[#16213E]'
                    }`}
                  >
                    {prop.type === 'Rent' ? 'For Rent' : 'For Sale'}
                  </span>
                  {prop.badge && (
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-manrope font-bold bg-white/92 text-[#16213E] shadow-sm backdrop-blur-sm">
                      {prop.badge}
                    </span>
                  )}
                </div>

                {/* Heart */}
                <motion.button
                  className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/92 backdrop-blur-sm flex items-center justify-center shadow-md"
                  whileTap={{ scale: 0.78 }}
                  onClick={(e) => { e.stopPropagation(); setLiked(p => ({ ...p, [prop.id]: !p[prop.id] })) }}
                >
                  <Heart size={14} className={liked[prop.id] ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
                </motion.button>
              </div>

              {/* CARD BODY */}
              <div className="p-5 pt-4">

                {/* PRICE — hero element, Zillow-style */}
                <div className="flex items-baseline gap-1 mb-1.5">
                  <span
                    className="font-bold text-[#D6A84F]"
                    style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.5rem' }}
                  >
                    {prop.price}
                  </span>
                  {prop.period && (
                    <span className="text-gray-400 font-manrope text-[13px]">{prop.period}</span>
                  )}
                </div>

                {/* TITLE */}
                <h3
                  className="text-[#16213E] font-bold mb-2 leading-snug"
                  style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.2rem' }}
                >
                  {prop.title}
                </h3>

                {/* LOCATION */}
                <div className="flex items-center gap-1.5 text-gray-400 font-manrope text-[12.5px] mb-4">
                  <MapPin size={11} className="text-[#D6A84F] shrink-0" />
                  {prop.location}
                </div>

                {/* STATS */}
                {prop.beds > 0 ? (
                  <div className="flex items-center gap-3 text-gray-500 font-manrope text-[13px] mb-4 pb-4 border-b border-gray-100">
                    <span><strong className="text-[#16213E]">{prop.beds}</strong> BD</span>
                    <span className="w-px h-3.5 bg-gray-200" />
                    <span><strong className="text-[#16213E]">{prop.baths}</strong> BA</span>
                    <span className="w-px h-3.5 bg-gray-200" />
                    <span><strong className="text-[#16213E]">{prop.sqm}</strong> m²</span>
                  </div>
                ) : (
                  <div className="text-gray-500 font-manrope text-[13px] mb-4 pb-4 border-b border-gray-100">
                    <strong className="text-[#16213E]">{prop.sqm}</strong> m² floor space
                  </div>
                )}

                {/* ACTIONS */}
                <div className="flex items-center gap-2">
                  {prop.brochure && (
                    <motion.a
                      href={prop.brochure}
                      download
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-gray-100 text-gray-500 hover:bg-[#D6A84F]/12 hover:text-[#D6A84F] font-manrope font-semibold text-[12px] transition-colors"
                      whileTap={{ scale: 0.92 }}
                      title="Download Brochure"
                    >
                      <FileText size={13} />
                      PDF
                    </motion.a>
                  )}
                  <motion.button
                    className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#16213E] text-white font-manrope font-semibold text-[13px]"
                    whileHover={{ backgroundColor: '#D6A84F', color: '#16213E' }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    View Details <ArrowRight size={13} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* VIEW ALL */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2.5 px-10 py-4 rounded-2xl border-2 border-[#16213E] text-[#16213E] font-manrope font-bold text-[14.5px] hover:bg-[#16213E] hover:text-white transition-all duration-300"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            View All Listings <ArrowRight size={16} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
