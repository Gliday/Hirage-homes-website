import { useState, useEffect } from 'react'
import { Link, useLocation } from '../router'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, Mail } from 'lucide-react'
import { useBooking } from '../BookingContext'
import { asset } from '../assetUrl'

const LINKS = [
  { label: 'Home',           page: '/',                anchor: '#hero',    id: 'hero'          },
  { label: 'Listings',       page: '/listings',         anchor: null,       id: 'listings'      },
  { label: 'Brochures',      page: '/brochures',        anchor: null,       id: 'brochures'     },
  { label: 'Neighbourhoods', page: '/neighbourhoods',   anchor: null,       id: 'neighborhoods' },
  { label: 'Contact',        page: null,               anchor: '#contact', id: 'contact'       },
]

export default function Navbar() {
  const [scrolled, setScrolled]           = useState(false)
  const [mobileOpen, setMobileOpen]       = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const location = useLocation()
  const isHomePage = location.pathname === '/'
  const { openModal } = useBooking()

  /* ── Scroll-aware background ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── Active section tracker (homepage only) ── */
  useEffect(() => {
    if (!isHomePage) return
    const observers = LINKS.filter(l => !l.page).map(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id) },
        { threshold: 0.22, rootMargin: '-70px 0px -28% 0px' }
      )
      obs.observe(el)
      return obs
    })
    return () => observers.forEach(obs => obs?.disconnect())
  }, [isHomePage])

  const isActive = (link) => {
    if (link.page) {
      if (link.page === '/') return location.pathname === '/'
      return location.pathname === link.page
    }
    if (!isHomePage) return false
    return activeSection === link.id
  }

  const renderLink = (link, className, extraProps = {}) => {
    if (link.page) {
      return (
        <Link key={link.label} to={link.page} className={className} {...extraProps}>
          {link.label}
        </Link>
      )
    }
    const href = !isHomePage && link.anchor === '#contact' ? '/#contact' : link.anchor
    return (
      <a key={link.label} href={href} className={className} {...extraProps}>
        {link.label}
      </a>
    )
  }

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-2 shadow-[0_2px_40px_rgba(0,0,0,0.4)]' : 'py-4'
        }`}
        style={{
          background: scrolled ? 'rgba(22,33,62,0.97)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
        }}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between gap-4">

          {/* LOGO */}
          <Link to="/" className="shrink-0">
            <motion.img
              src={asset('/images/logos/logo-white.png')}
              alt="Hirage Homes"
              className="h-14 w-auto"
              style={{ filter: 'drop-shadow(0 2px 12px rgba(255,255,255,0.18))' }}
              whileHover={{ scale: 1.06 }}
              transition={{ duration: 0.25 }}
            />
          </Link>

          {/* ── RIBBON NAVIGATION ── */}
          <div
            className="hidden lg:flex items-center gap-0.5 rounded-full px-2 py-1.5 transition-all duration-300"
            style={{
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.13)',
            }}
          >
            {LINKS.map((link) =>
              renderLink(
                link,
                `relative px-4 py-1.5 rounded-full font-manrope font-medium text-[13.5px] whitespace-nowrap transition-all duration-300 ${
                  isActive(link)
                    ? 'bg-[#D6A84F] text-[#16213E] font-bold shadow-[0_2px_14px_rgba(214,168,79,0.45)]'
                    : 'text-white/75 hover:text-white hover:bg-white/10'
                }`
              )
            )}
          </div>

          {/* DESKTOP CTA */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <a
              href="tel:+254708874904"
              className="flex items-center gap-1.5 font-manrope text-[13px] text-white/50 hover:text-white/80 transition-colors"
            >
              <Phone size={13} />
              +254 708 874 904
            </a>
            <motion.button
              onClick={openModal}
              className="px-5 py-2.5 rounded-xl font-manrope font-bold text-[14px] text-[#16213E] bg-[#D6A84F] shadow-[0_4px_20px_rgba(214,168,79,0.4)]"
              whileHover={{ scale: 1.05, boxShadow: '0 8px 30px rgba(214,168,79,0.6)' }}
              whileTap={{ scale: 0.96 }}
            >
              Book a Viewing
            </motion.button>
          </div>

          {/* HAMBURGER */}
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

      {/* ── MOBILE SLIDE-OUT ── */}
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
              className="fixed right-0 top-0 bottom-0 w-full max-w-[320px] z-[99] bg-[#16213E] flex flex-col px-6 pt-5 pb-8 shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.38, ease: [0.32, 0.72, 0, 1] }}
            >
              <div className="flex items-center justify-between mb-10">
                <img src={asset('/images/logos/logo-white.png')} alt="" className="h-12 w-auto" />
                <motion.button
                  className="text-white/60 hover:text-white p-1.5"
                  onClick={() => setMobileOpen(false)}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={22} />
                </motion.button>
              </div>

              <nav className="flex flex-col gap-1.5 flex-1">
                {LINKS.map((link, i) =>
                  renderLink(
                    link,
                    `py-3.5 px-4 rounded-xl font-manrope font-medium text-[17px] transition-colors border ${
                      isActive(link)
                        ? 'bg-[#D6A84F]/15 text-[#D6A84F] border-[#D6A84F]/25'
                        : 'text-white/80 hover:text-[#D6A84F] hover:bg-white/5 border-transparent'
                    }`,
                    {
                      onClick: () => setMobileOpen(false),
                      style: { animationDelay: `${i * 70}ms` },
                    }
                  )
                )}
              </nav>

              <div className="space-y-3 mt-8 pt-6 border-t border-white/8">
                <a href="tel:+254708874904" className="flex items-center gap-2.5 text-white/40 font-manrope text-sm">
                  <Phone size={13} /> +254 708 874 904
                </a>
                <a href="mailto:hiragehomeske@gmail.com" className="flex items-center gap-2.5 text-white/40 font-manrope text-sm">
                  <Mail size={13} /> hiragehomeske@gmail.com
                </a>
                <motion.button
                  onClick={() => { setMobileOpen(false); openModal() }}
                  className="block w-full py-4 text-center rounded-xl font-manrope font-bold text-[#16213E] bg-[#D6A84F] text-[15px] mt-3"
                  whileTap={{ scale: 0.97 }}
                >
                  Book a Viewing
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
