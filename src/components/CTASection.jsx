import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageCircle, Calendar } from 'lucide-react'
import KenyaAnimationBg from './KenyaAnimationBg'
import { useBooking } from '../BookingContext'

export default function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.25 })
  const { openModal } = useBooking()

  return (
    <section className="relative overflow-hidden py-28" style={{ background: '#111B30' }}>

      {/* ── Kenya animation background ── */}
      <KenyaAnimationBg nightBg={false} />

      {/* Edge lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D6A84F]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D6A84F]/15 to-transparent" />

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10 text-center">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border mb-8"
            style={{ background: 'rgba(214,168,79,0.08)', borderColor: 'rgba(214,168,79,0.25)' }}
          >
            <motion.span
              className="w-2 h-2 rounded-full bg-[#D6A84F]"
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
            <span className="font-manrope font-bold text-[#D6A84F] text-[11px] tracking-[0.2em] uppercase">
              Let's Find Your Home
            </span>
          </div>

          <h2
            className="text-white font-bold mb-5"
            style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2.4rem, 5.5vw, 4rem)', lineHeight: 1.1 }}
          >
            Ready to Find Your <br />
            <span className="text-[#D6A84F]">Perfect Property?</span>
          </h2>

          <p className="text-white font-inter text-[16.5px] leading-relaxed mb-12 max-w-xl mx-auto">
            Speak directly with Flevian and our team. We'll match you with verified properties
            that fit your budget, lifestyle, and timeline — no pressure, no hidden agendas.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="https://wa.me/254708874904?text=Hi%20Hirage%20Homes%2C%20I%20am%20looking%20for%20a%20property"
              target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-9 py-4 rounded-2xl font-manrope font-bold text-[15px] text-[#16213E] bg-[#D6A84F] shadow-[0_8px_32px_rgba(214,168,79,0.35)] w-full sm:w-auto"
              whileHover={{ scale: 1.04, boxShadow: '0 14px 44px rgba(214,168,79,0.55)' }}
              whileTap={{ scale: 0.97 }}
            >
              <MessageCircle size={18} />
              WhatsApp Us Now
            </motion.a>
            <motion.button
              onClick={openModal}
              className="flex items-center justify-center gap-3 px-9 py-4 rounded-2xl font-manrope font-bold text-[15px] text-white bg-white/10 border border-white/20 hover:bg-white/15 hover:border-[#D6A84F]/50 transition-all w-full sm:w-auto"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <Calendar size={18} />
              Book a Viewing
            </motion.button>
          </div>

          <p className="text-white/55 font-manrope text-[13px] mt-9 leading-relaxed">
            📍 Argwings Kodhek Rd, Nairobi &nbsp;·&nbsp; ✉️ hiragehomeske@gmail.com &nbsp;·&nbsp; 📞 +254 708 874 904
          </p>
        </motion.div>
      </div>
    </section>
  )
}
