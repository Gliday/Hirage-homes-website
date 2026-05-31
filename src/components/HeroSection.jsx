import { motion } from 'framer-motion'
import { Search, MapPin, Home, Wallet, ArrowDown } from 'lucide-react'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260210_031346_d87182fb-b0af-4273-84d1-c6fd17d6bf0f.mp4'

const WORDS = ['Your', 'Gateway', 'to', 'Exceptional', 'Living']

const QUICK_STATS = [
  { value: '2,400+', label: 'Listings' },
  { value: '1,200+', label: 'Clients' },
  { value: '47',     label: 'Areas' },
  { value: '8 Yrs',  label: 'Experience' },
]

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col overflow-hidden">

      {/* ── NAIROBI GOLDEN SUNSET WALLPAPER ── */}
      <div className="absolute inset-0">
        {/* Primary: Nairobi golden-hour skyline (reggie-b shot) */}
        <img
          src="/images/bg/nairobi-sunset.jpg"
          alt="Nairobi skyline at sunset"
          className="w-full h-full object-cover object-center"
        />
        {/* Subtle video motion overlay */}
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay"
          src={VIDEO_URL}
          autoPlay loop muted playsInline
        />
        {/* Gradient: dark top (for nav) → lighter mid → dark bottom (for text) */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f2137]/85 via-[#0f2137]/45 to-[#0f2137]/88" />
        {/* Warm golden radial glow to echo sunset */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_38%,rgba(201,152,58,0.12)_0%,transparent_65%)]" />
      </div>

      {/* ── HERO CONTENT ── */}
      <div className="relative z-10 flex flex-col items-center justify-center flex-1 text-center px-4 pt-28 pb-20">

        {/* LIVE BADGE */}
        <motion.div
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-10 border"
          style={{
            background: 'rgba(201,152,58,0.12)',
            borderColor: 'rgba(201,152,58,0.35)',
            backdropFilter: 'blur(12px)',
          }}
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <motion.span
            className="w-2 h-2 rounded-full bg-[#c9983a] shrink-0"
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          />
          <span className="font-manrope font-semibold text-[#e2b84a] text-[12.5px] tracking-wide">
            Premium Properties · Kilimani · Kileleshwa · Lavington
          </span>
        </motion.div>

        {/* ANIMATED HEADLINE */}
        <h1 className="flex flex-wrap justify-center gap-x-4 gap-y-1 mb-7 px-2">
          {WORDS.map((word, i) => (
            <motion.span
              key={i}
              className="leading-[1.05] font-bold inline-block"
              style={{
                fontFamily: '"Playfair Display", serif',
                fontSize: 'clamp(2.8rem, 8vw, 6.5rem)',
                color: word === 'Exceptional' ? '#e2b84a' : '#ffffff',
              }}
              initial={{ opacity: 0, y: 70, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.3 + i * 0.13, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* SUBTEXT */}
        <motion.p
          className="font-inter text-white/75 text-[17px] max-w-[590px] leading-[1.72] mb-10"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.7 }}
        >
          Discover handpicked homes, apartments, and premium properties across
          Nairobi's most sought-after neighbourhoods — verified listings, real guidance.
        </motion.p>

        {/* GLASSMORPHISM SEARCH BAR */}
        <motion.div
          className="w-full max-w-3xl rounded-2xl flex flex-col sm:flex-row gap-2 p-2"
          style={{
            background: 'rgba(15,33,55,0.55)',
            backdropFilter: 'blur(28px)',
            WebkitBackdropFilter: 'blur(28px)',
            border: '1px solid rgba(201,152,58,0.25)',
            boxShadow: '0 8px 48px rgba(0,0,0,0.35), inset 0 1px 0 rgba(201,152,58,0.08)',
          }}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.7 }}
        >
          {[
            { icon: MapPin, placeholder: 'Location',   options: ['Kilimani','Kileleshwa','Lavington','Westlands','Karen','Runda'] },
            { icon: Home,   placeholder: 'Buy / Rent', options: ['Buy','Rent','Short Stay'] },
            { icon: Wallet, placeholder: 'Budget',     options: ['Under KES 30K/mo','KES 30K–80K/mo','KES 80K+/mo','Under KES 5M','KES 5M–20M','KES 20M+'] },
          ].map(({ icon: Icon, placeholder, options }, idx) => (
            <div key={idx} className="flex items-center gap-2.5 flex-1 px-4 py-3.5 rounded-xl hover:bg-white/5 transition-colors">
              <Icon size={15} className="text-[#c9983a] shrink-0" />
              <select defaultValue="" className="bg-transparent text-white font-manrope text-[13px] w-full outline-none cursor-pointer appearance-none">
                <option value="" disabled>{placeholder}</option>
                {options.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          ))}

          <motion.button
            className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-manrope font-bold text-[14px] text-[#0f2137] bg-[#c9983a] shrink-0 shadow-lg"
            whileHover={{ scale: 1.04, boxShadow: '0 8px 30px rgba(201,152,58,0.65)' }}
            whileTap={{ scale: 0.96 }}
          >
            <Search size={16} /> Search
          </motion.button>
        </motion.div>

        {/* QUICK STATS */}
        <motion.div
          className="flex flex-wrap justify-center gap-x-10 gap-y-4 mt-14 pt-8 border-t border-white/15 w-full max-w-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.65, duration: 0.8 }}
        >
          {QUICK_STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-[#e2b84a] font-bold text-2xl leading-none" style={{ fontFamily: '"Playfair Display", serif' }}>
                {s.value}
              </div>
              <div className="text-white/55 font-manrope text-[10px] uppercase tracking-[0.2em] mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.div
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.3, duration: 0.6 }}
      >
        <span className="text-white/40 font-manrope text-[10px] tracking-[0.28em] uppercase">Explore</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.9, ease: 'easeInOut' }}>
          <ArrowDown size={14} className="text-white/40" />
        </motion.div>
      </motion.div>
    </section>
  )
}
