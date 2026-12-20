import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageCircle, Calendar, MapPin, Mail, Phone } from 'lucide-react'
import KenyaAnimationBg from './KenyaAnimationBg'
import { useBooking } from '../BookingContext'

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

export default function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const { openModal } = useBooking()

  return (
    <section className="relative overflow-hidden" style={{ background: '#0D1523' }}>

      <KenyaAnimationBg nightBg={false} />

      {/* Top rule */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D6A84F]/35 to-transparent" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-24 lg:py-36">

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* LEFT — headline */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <motion.span
                className="w-2 h-2 rounded-full bg-[#D6A84F]"
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
              <span className="font-manrope font-bold text-[#D6A84F] text-[11px] tracking-[0.26em] uppercase">
                Let's Find Your Home
              </span>
            </div>

            <div className="mb-8">
              <MaskReveal delay={0.08} isInView={isInView}>
                <h2
                  className="text-white font-bold"
                  style={{
                    fontFamily: '"Playfair Display", serif',
                    fontSize: 'clamp(2.8rem, 6vw, 5rem)',
                    lineHeight: 1.05,
                  }}
                >
                  Ready to Find
                </h2>
              </MaskReveal>
              <MaskReveal delay={0.18} isInView={isInView}>
                <h2
                  style={{
                    fontFamily: '"Playfair Display", serif',
                    fontSize: 'clamp(2.8rem, 6vw, 5rem)',
                    lineHeight: 1.05,
                    color: '#D6A84F',
                    fontWeight: 700,
                  }}
                >
                  Your Perfect Home?
                </h2>
              </MaskReveal>
            </div>

            <motion.p
              className="text-white/60 font-inter text-[16px] leading-[1.8] mb-10 max-w-md"
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.42, duration: 0.7 }}
            >
              Speak directly with Flevian and our team. We'll match you with verified properties that fit your budget, lifestyle, and timeline — no pressure, no hidden agendas.
            </motion.p>

            {/* Contact info */}
            <motion.div
              className="space-y-4 text-white/50 font-manrope text-[13.5px]"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              {[
                { icon: MapPin, text: 'Argwings Kodhek Rd, Nairobi' },
                { icon: Mail,   text: 'hiragehomeske@gmail.com' },
                { icon: Phone,  text: '+254 708 874 904' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <Icon size={14} className="text-[#D6A84F] shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — frosted glass card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="rounded-3xl p-10 lg:p-12"
              style={{
                background: 'rgba(22,33,62,0.6)',
                border: '1px solid rgba(214,168,79,0.22)',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 32px 80px rgba(0,0,0,0.5)',
              }}
            >
              <div
                className="text-white font-bold mb-2"
                style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.5rem' }}
              >
                Get in Touch
              </div>
              <p className="text-white/50 font-inter text-[14px] mb-10 leading-[1.75]">
                Our team typically responds within the hour. Let's find your perfect property together.
              </p>

              <div className="space-y-4">
                <motion.a
                  href="https://wa.me/254708874904?text=Hi%20Hirage%20Homes%2C%20I%20am%20looking%20for%20a%20property"
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full px-8 py-4 rounded-2xl font-manrope font-bold text-[15px] text-[#16213E] bg-[#D6A84F]"
                  style={{ boxShadow: '0 8px 32px rgba(214,168,79,0.35)' }}
                  whileHover={{ scale: 1.03, boxShadow: '0 14px 44px rgba(214,168,79,0.55)' }}
                  whileTap={{ scale: 0.97 }}
                >
                  <MessageCircle size={18} />
                  WhatsApp Us Now
                </motion.a>

                <motion.button
                  onClick={openModal}
                  className="flex items-center justify-center gap-3 w-full px-8 py-4 rounded-2xl font-manrope font-bold text-[15px] text-white border border-white/18 hover:border-[#D6A84F]/50 hover:bg-white/8 transition-all"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Calendar size={18} />
                  Book a Viewing
                </motion.button>
              </div>

              {/* Trust row */}
              <div className="mt-8 pt-7 border-t border-white/10 flex items-center justify-between">
                <div className="text-center">
                  <div className="text-[#E8BF65] font-bold text-[20px]" style={{ fontFamily: '"Playfair Display", serif' }}>4.9★</div>
                  <div className="text-white/40 font-manrope text-[11px] mt-0.5">Rating</div>
                </div>
                <div className="w-px h-10 bg-white/10" />
                <div className="text-center">
                  <div className="text-[#E8BF65] font-bold text-[20px]" style={{ fontFamily: '"Playfair Display", serif' }}>1,200+</div>
                  <div className="text-white/40 font-manrope text-[11px] mt-0.5">Clients Served</div>
                </div>
                <div className="w-px h-10 bg-white/10" />
                <div className="text-center">
                  <div className="text-[#E8BF65] font-bold text-[20px]" style={{ fontFamily: '"Playfair Display", serif' }}>8 Yrs</div>
                  <div className="text-white/40 font-manrope text-[11px] mt-0.5">Experience</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom rule */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D6A84F]/15 to-transparent" />
    </section>
  )
}
