import { motion } from 'framer-motion'
import { Instagram, Phone, Mail, MapPin, ArrowUpRight, MessageCircle } from 'lucide-react'
import { asset } from '../assetUrl'

const QUICK_LINKS = [
  { label: 'Home',            href: '#hero' },
  { label: 'Listings',        href: '#listings' },
  { label: 'Brochures',       href: '#brochures' },
  { label: 'Neighbourhoods',  href: '#neighborhoods' },
  { label: 'Contact',         href: '#contact' },
]

const SERVICES = [
  'Property Listings (Buy & Rent)',
  'Site Visit Coordination',
  'Buyer & Renter Advisory',
  'Property Sourcing',
  'Rental Management',
  'Investment Guidance',
]

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0D1523] text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Editorial statement row */}
        <div className="flex items-center justify-between gap-8 pb-16 mb-16 border-b border-white/8">
          <h3
            className="font-bold text-white/90"
            style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: 'clamp(1.5rem, 3.5vw, 2.8rem)',
              lineHeight: 1.15,
              maxWidth: '520px',
            }}
          >
            Your Gateway to<br />
            <span style={{ color: '#D6A84F' }}>Exceptional Living.</span>
          </h3>
          <div className="shrink-0 hidden md:block">
            <div className="flex items-center gap-2 text-white/35 font-manrope text-[12px] uppercase tracking-widest">
              <span className="w-8 h-px bg-[#D6A84F]/40" />
              Nairobi, Kenya — Est. 2016
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/10">

          {/* BRAND */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img src={asset('/images/logos/logo-white.png')} alt="" className="h-10 w-auto" />
            </div>
            <p className="text-white/65 font-inter text-[13.5px] leading-relaxed mb-6">
              "Your Gateway to Exceptional Living" — premium real estate advisory and
              verified property listings across Nairobi, Kenya.
            </p>
            <div className="flex gap-3">
              {[
                { href: 'https://www.instagram.com/hirage_homes?igsh=MWE0Nm51cTdzYzAxNQ==', title: 'Instagram', Icon: Instagram },
              ].map(({ href, title, Icon }) => (
                <motion.a key={title} href={href} target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/8 border border-white/12 flex items-center justify-center text-white/55 hover:text-[#D6A84F] hover:border-[#D6A84F]/35 transition-all"
                  whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} title={title}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
              <motion.a href="https://www.tiktok.com/@hirage.homeske" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/8 border border-white/12 flex items-center justify-center text-white/55 hover:text-[#D6A84F] hover:border-[#D6A84F]/35 transition-all font-manrope font-bold text-[11px]"
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} title="TikTok"
              >TT</motion.a>
              <motion.a href="https://wa.me/254708874904" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/8 border border-white/12 flex items-center justify-center text-white/55 hover:text-[#D6A84F] hover:border-[#D6A84F]/35 transition-all"
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} title="WhatsApp"
              >
                <MessageCircle size={15} />
              </motion.a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="font-manrope font-bold text-[11px] text-white/55 uppercase tracking-[0.2em] mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="flex items-center gap-1 font-manrope text-[14px] text-white/72 hover:text-[#D6A84F] transition-colors group">
                    {link.label}
                    <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h4 className="font-manrope font-bold text-[11px] text-white/55 uppercase tracking-[0.2em] mb-6">Services</h4>
            <ul className="space-y-3">
              {SERVICES.map((s) => <li key={s} className="font-manrope text-[13.5px] text-white/65">{s}</li>)}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="font-manrope font-bold text-[11px] text-white/55 uppercase tracking-[0.2em] mb-6">Get in Touch</h4>
            <div className="space-y-4">
              {[
                { href: 'tel:+254708874904', Icon: Phone, text: '+254 708 874 904' },
                { href: 'mailto:hiragehomeske@gmail.com', Icon: Mail, text: 'hiragehomeske@gmail.com' },
              ].map(({ href, Icon, text }) => (
                <a key={text} href={href} className="flex items-start gap-3 text-white/65 hover:text-[#D6A84F] transition-colors">
                  <Icon size={14} className="mt-0.5 shrink-0" />
                  <span className="font-manrope text-[13.5px]">{text}</span>
                </a>
              ))}
              <div className="flex items-start gap-3 text-white/65">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span className="font-manrope text-[13.5px] leading-relaxed">Argwings Kodhek Rd,<br />Nairobi, Kenya</span>
              </div>
            </div>

            <motion.a
              href="https://wa.me/254708874904?text=Hi%20Hirage%20Homes%2C%20I%20am%20interested%20in%20a%20property"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-7 px-5 py-3 rounded-xl bg-[#D6A84F] text-[#16213E] font-manrope font-bold text-[13px] shadow-[0_4px_20px_rgba(214,168,79,0.28)]"
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            >
              <MessageCircle size={14} /> Chat on WhatsApp
            </motion.a>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-8">
          <p className="text-white/35 font-manrope text-[12.5px]">© 2026 Hirage Homes KE. All rights reserved.</p>
          <p className="text-white/35 font-manrope text-[12.5px] italic" style={{ fontFamily: '"Playfair Display", serif' }}>
            Your Gateway to Exceptional Living
          </p>
        </div>
      </div>
    </footer>
  )
}
