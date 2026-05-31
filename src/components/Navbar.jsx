import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, Mail } from 'lucide-react'

const LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Listings', href: '#listings' },
  { label: 'Brochures', href: '#brochures' },
  { label: 'Neighbourhoods', href: '#neighborhoods' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0d1f35]/96 backdrop-blur-xl shadow-[0_2px_40px_rgba(0,0,0,0.4)] py-2'
            : 'bg-gradient-to-b from-black/40 to-transparent py-4'
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">

          {/* ── LOGO ── */}
          <a href="#hero" className="flex items-center gap-3 group">
            <motion.img
              src="/images/logos/logo-white.png"
              alt="Hirage Homes"
              className="h-12 w-auto"
              whileHover={{ scale: 1.06 }}
              transition={{ duration: 0.25 }}
            />
          </a>

          {/* ── DESKTOP LINKS ── */}
          <ul className="hidden lg:flex items-center gap-7">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="relative font-manrope font-medium text-[14px] text-white/80 hover:text-[#c9a84c] transition-colors duration-200 group"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-[#c9a84c] group-hover:w-full transition-all duration-300" />
                </a>
              </li>
            ))}
          </ul>

          {/* ── DESKTOP CTA ── */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+254708874904"
              className="flex items-center gap-1.5 font-manrope text-[13px] text-white/50 hover:text-white/80 transition-colors"
            >
              <Phone size={13} />
              +254 708 874 904
            </a>
            <motion.a
              href="https://wa.me/254708874904?text=Hi%20Hirage%20Homes%2C%20I%20am%20interested%20in%20a%20property%20viewing"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl font-manrope font-bold text-[14px] text-[#0d1f35] bg-[#c9a84c] shadow-[0_4px_20px_rgba(201,168,76,0.4)]"
              whileHover={{ scale: 1.05, boxShadow: '0 8px 30px rgba(201,168,76,0.6)' }}
              whileTap={{ scale: 0.96 }}
            >
              Book a Viewing
            </motion.a>
          </div>

          {/* ── HAMBURGER ── */}
          <motion.button
            className="lg:hidden text-white p-2 rounded-xl hover:bg-white/10"
            onClick={() => setMobileOpen(true)}
            whileTap={{ scale: 0.9 }}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </motion.button>
        </div>
      </motion.nav>

      {/* ── MOBILE OVERLAY ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[98] bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed right-0 top-0 bottom-0 w-full max-w-[320px] z-[99] bg-[#0d1f35] flex flex-col px-6 pt-5 pb-8 shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.38, ease: [0.32, 0.72, 0, 1] }}
            >
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-3">
                  <img src="/images/logos/logo-white.png" alt="" className="h-10 w-auto" />
                </div>
                <motion.button className="text-white/60 hover:text-white p-1.5" onClick={() => setMobileOpen(false)} whileTap={{ scale: 0.9 }}>
                  <X size={22} />
                </motion.button>
              </div>

              <nav className="flex flex-col gap-1 flex-1">
                {LINKS.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    className="py-3.5 border-b border-white/5 text-white/80 hover:text-[#c9a84c] transition-colors font-manrope font-medium text-[17px]"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07, duration: 0.35 }}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <div className="space-y-3 mt-8 pt-6 border-t border-white/8">
                <a href="tel:+254708874904" className="flex items-center gap-2.5 text-white/40 font-manrope text-sm">
                  <Phone size={13} /> +254 708 874 904
                </a>
                <a href="mailto:hiragehomeske@gmail.com" className="flex items-center gap-2.5 text-white/40 font-manrope text-sm">
                  <Mail size={13} /> hiragehomeske@gmail.com
                </a>
                <motion.a
                  href="https://wa.me/254708874904"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-4 text-center rounded-xl font-manrope font-bold text-[#0d1f35] bg-[#c9a84c] text-[15px] mt-3"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setMobileOpen(false)}
                >
                  Book a Viewing
                </motion.a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
