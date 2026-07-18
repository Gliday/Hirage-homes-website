import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FileText, Eye, ArrowRight } from 'lucide-react'
import PDFViewerModal from './PDFViewerModal'
import { asset } from '../assetUrl'

const BROCHURES = [
  {
    title: 'Balozi Suites',
    subtitle: 'Luxury residential development · Kilimani',
    file: asset('/brochures/balozi-suites.pdf'),
    size: '16.9 MB',
    image: asset('/images/properties/prop1.png'),
    tag: 'For Sale',
  },
  {
    title: 'NEXT Apartments',
    subtitle: 'Modern city-edge living · Embakasi',
    file: null,
    size: null,
    image: asset('/images/properties/next-apts.jpg'),
    tag: 'New Launch',
  },
  {
    title: 'Catalogue Astana',
    subtitle: 'Westlands premium catalogue',
    file: asset('/brochures/catalogue-astana.pdf'),
    size: '25.6 MB',
    image: asset('/images/properties/prop2.png'),
    tag: 'For Sale',
  },
  {
    title: 'Crystal Oak',
    subtitle: 'Serene residences · Kileleshwa',
    file: asset('/brochures/crystal-oak.pdf'),
    size: '12.4 MB',
    image: asset('/images/properties/prop3.png'),
    tag: 'For Rent',
  },
  {
    title: 'Karura View Apartments',
    subtitle: 'Nature & city blend · Runda',
    file: asset('/brochures/karura-view.pdf'),
    size: '28 MB',
    image: asset('/images/properties/prop4.png'),
    tag: 'For Sale',
  },
  {
    title: 'Kego Plaza 2',
    subtitle: 'Commercial & mixed-use · Nairobi CBD',
    file: asset('/brochures/kego-plaza-2.pdf'),
    size: '0.5 MB',
    image: asset('/images/properties/prop5.png'),
    tag: 'Commercial',
  },
]

export default function BrochuresSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })
  const [pdfViewer, setPdfViewer] = useState(null)

  return (
    <section id="brochures" className="py-24 relative overflow-hidden" style={{ background: '#F6EFE6' }}>

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[280px]"
          style={{ background: 'radial-gradient(ellipse, rgba(214,168,79,0.07) 0%, transparent 70%)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">

        <motion.div
          ref={ref}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div>
            <p className="font-manrope font-bold text-[#D6A84F] text-[11px] tracking-[0.22em] uppercase mb-2">
              Official Documents
            </p>
            <h2
              className="text-[#16213E] font-bold leading-tight"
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
              className="group rounded-3xl overflow-hidden bg-white shadow-[0_4px_28px_rgba(0,0,0,0.08)] hover:shadow-[0_22px_65px_rgba(22,33,62,0.15)] transition-all duration-500 cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.09, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8 }}
            >
              {/* IMAGE + BOLD OVERLAID TITLE */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={b.image}
                  alt={b.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                />

                {/* Deep gradient for legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/45 to-transparent" />

                {/* Top tag */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-manrope font-bold bg-white/15 text-white border border-white/30 backdrop-blur-sm">
                    {b.tag}
                  </span>
                </div>

                {/* PDF icon */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-xl flex items-center justify-center bg-white/15 border border-white/25 backdrop-blur-sm">
                  <FileText size={16} className="text-white" />
                </div>

                {/* BOLD TITLE overlaid at bottom of image */}
                <div className="absolute bottom-0 left-0 right-0 px-5 pb-5 pt-16">
                  <h3
                    className="text-white font-bold leading-tight mb-1.5"
                    style={{
                      fontFamily: '"Playfair Display", serif',
                      fontSize: 'clamp(1.45rem, 2.1vw, 1.875rem)',
                      textShadow: '0 2px 10px rgba(0,0,0,0.5)',
                    }}
                  >
                    {b.title}
                  </h3>
                  <p className="text-white/65 font-manrope text-[12.5px] leading-relaxed">
                    {b.subtitle}
                  </p>
                </div>
              </div>

              {/* ACTION BAR */}
              <div className="p-4">
                {b.file ? (
                  <div className="flex items-center gap-2">
                    <motion.button
                      onClick={() => setPdfViewer({ file: b.file, title: b.title })}
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#16213E] text-white font-manrope font-bold text-[13.5px]"
                      whileHover={{ backgroundColor: '#D6A84F', color: '#16213E' }}
                      whileTap={{ scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Eye size={15} />
                      View Brochure
                    </motion.button>
                    {b.size && (
                      <span className="text-gray-400 font-manrope text-[12px] shrink-0 px-2">{b.size}</span>
                    )}
                  </div>
                ) : (
                  <motion.a
                    href="#contact"
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl border-2 border-[#16213E]/15 text-[#16213E] font-manrope font-bold text-[13.5px] hover:bg-[#16213E] hover:text-white transition-colors duration-250"
                    whileTap={{ scale: 0.96 }}
                  >
                    Request Info <ArrowRight size={14} />
                  </motion.a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-center text-gray-400 font-inter text-[13px] mt-10"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
        >
          Need a custom property search? &nbsp;
          <a href="#contact" className="text-[#D6A84F] font-semibold hover:underline">
            Contact Flevian directly →
          </a>
        </motion.p>
      </div>

      <PDFViewerModal
        file={pdfViewer?.file ?? null}
        title={pdfViewer?.title ?? ''}
        onClose={() => setPdfViewer(null)}
      />
    </section>
  )
}
