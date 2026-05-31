import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FileText, Download, ArrowRight } from 'lucide-react'

const BROCHURES = [
  {
    title: 'Balozi Suites',
    subtitle: 'Luxury residential development',
    file: '/brochures/balozi-suites.pdf',
    size: '16.9 MB',
    color: '#0d1f35',
    image: '/images/properties/prop1.png',
  },
  {
    title: 'NEXT Apartments',
    subtitle: 'Modern city-edge living',
    file: null,
    size: null,
    color: '#1a3c5e',
    image: '/images/properties/next-apts.jpg',
  },
  {
    title: 'Catalogue Astana',
    subtitle: 'Westlands premium catalogue',
    file: '/brochures/catalogue-astana.pdf',
    size: '25.6 MB',
    color: '#c9a84c',
    image: '/images/properties/prop2.png',
  },
  {
    title: 'Crystal Oak',
    subtitle: 'Kileleshwa serene residences',
    file: '/brochures/crystal-oak.pdf',
    size: '12.4 MB',
    color: '#2d5a27',
    image: '/images/properties/prop3.png',
  },
  {
    title: 'Karura View Apartments',
    subtitle: 'Runda — nature & city blend',
    file: '/brochures/karura-view.pdf',
    size: '28 MB',
    color: '#0d1f35',
    image: '/images/properties/prop4.png',
  },
  {
    title: 'Kego Plaza 2',
    subtitle: 'Commercial & mixed-use opportunity',
    file: '/brochures/kego-plaza-2.pdf',
    size: '0.5 MB',
    color: '#7b3f00',
    image: '/images/properties/prop5.png',
  },
]

export default function BrochuresSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section id="brochures" className="py-24" style={{ background: '#f7f4ef' }}>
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
              Official Documents
            </p>
            <h2
              className="text-[#0d1f35] font-bold leading-tight"
              style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2rem, 4vw, 2.9rem)' }}
            >
              Property Brochures
            </h2>
          </div>
          <p className="text-gray-400 font-inter text-sm max-w-xs text-right hidden sm:block leading-relaxed">
            Download official brochures, floor plans, and pricing guides for each development
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BROCHURES.map((b, i) => (
            <motion.div
              key={b.title}
              className="group rounded-2xl overflow-hidden bg-white shadow-[0_2px_20px_rgba(0,0,0,0.07)] hover:shadow-[0_16px_50px_rgba(13,31,53,0.13)] transition-all duration-500"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.09, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
            >
              {/* THUMBNAIL */}
              <div className="relative h-40 overflow-hidden">
                <img
                  src={b.image}
                  alt={b.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                {/* PDF icon overlay */}
                <div className="absolute bottom-3 right-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
                    style={{ background: b.color }}
                  >
                    <FileText size={18} className="text-white" />
                  </div>
                </div>
              </div>

              {/* BODY */}
              <div className="p-5">
                <h3
                  className="text-[#0d1f35] font-bold text-[16px] mb-1"
                  style={{ fontFamily: '"Playfair Display", serif' }}
                >
                  {b.title}
                </h3>
                <p className="text-gray-400 font-inter text-[13px] mb-4">{b.subtitle}</p>

                {b.file ? (
                  <div className="flex items-center gap-2">
                    <motion.a
                      href={b.file}
                      download
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#0d1f35] text-white font-manrope font-bold text-[13px]"
                      whileHover={{ backgroundColor: '#c9a84c', color: '#0d1f35' }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Download size={14} />
                      Download PDF
                    </motion.a>
                    {b.size && (
                      <span className="text-gray-400 font-manrope text-[12px] shrink-0">{b.size}</span>
                    )}
                  </div>
                ) : (
                  <motion.a
                    href="#contact"
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border-2 border-[#0d1f35]/20 text-[#0d1f35] font-manrope font-bold text-[13px] hover:bg-[#0d1f35] hover:text-white transition-colors duration-250"
                    whileTap={{ scale: 0.95 }}
                  >
                    Request Info <ArrowRight size={13} />
                  </motion.a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* NOTE */}
        <motion.p
          className="text-center text-gray-400 font-inter text-[13px] mt-10"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
        >
          Need a custom property search? &nbsp;
          <a href="#contact" className="text-[#c9a84c] font-semibold hover:underline">
            Contact Flevian directly →
          </a>
        </motion.p>
      </div>
    </section>
  )
}
