import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, MapPin, ArrowDown, CheckCircle } from 'lucide-react'
import { asset } from '../assetUrl'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260210_031346_d87182fb-b0af-4273-84d1-c6fd17d6bf0f.mp4'

const HERO_BG      = asset('/images/bg/hero-family.jpg')
const HANDOVER_IMG = asset('/images/bg/handover-card.jpg')

const WORDS = [
  { text: 'Your',        gold: false },
  { text: 'Gateway',     gold: false },
  { text: 'to',          gold: false },
  { text: 'Exceptional', gold: true  },
  { text: 'Living',      gold: false },
]

const QUICK_STATS = [
  { value: '2,400+', label: 'Listings'    },
  { value: '1,200+', label: 'Clients'     },
  { value: '47',     label: 'Areas'       },
  { value: '8 Yrs',  label: 'Experience'  },
]

const TABS = ['Buy', 'Rent', 'Short Stay']

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState('Buy')
  return (
    <section id="hero" className="relative min-h-screen flex flex-col overflow-hidden">

      {/* ── HERO BACKGROUND ── */}
      <div className="absolute inset-0">
        <img
          src={HERO_BG}
          alt="Hirage Homes agent handing keys to an African family"
          className="w-full h-full object-cover object-center"
        />
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-15 mix-blend-overlay"
          src={VIDEO_URL}
          autoPlay loop muted playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#16213E]/96 via-[#16213E]/82 to-[#16213E]/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#16213E]/55 via-transparent to-[#16213E]/65" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_15%_42%,rgba(214,168,79,0.09)_0%,transparent_70%)]" />
      </div>

      {/* ── SPLIT LAYOUT ── */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between flex-1 max-w-7xl mx-auto w-full px-6 lg:pl-16 lg:pr-0 pt-28 pb-16 gap-8 lg:gap-8">

        {/* ── LEFT: Text + Search ── */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left flex-1 min-w-0 lg:max-w-[640px]">

          {/* LIVE BADGE */}
          <motion.div
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-8 border"
            style={{
              background: 'rgba(214,168,79,0.14)',
              borderColor: 'rgba(214,168,79,0.40)',
              backdropFilter: 'blur(12px)',
            }}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <motion.span
              className="w-2 h-2 rounded-full bg-[#D6A84F] shrink-0"
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            />
            <span className="font-manrope font-semibold text-[#E8BF65] text-[12.5px] tracking-wide"
              style={{ textShadow: '0 1px 6px rgba(0,0,0,0.5)' }}
            >
              Premium Properties · Kilimani · Kileleshwa · Lavington
            </span>
          </motion.div>

          {/* ANIMATED HEADLINE — per-word mask reveal */}
          <h1 className="flex flex-wrap justify-center lg:justify-start gap-x-3 gap-y-1 mb-6">
            {WORDS.map(({ text, gold }, i) => (
              <span key={i} style={{ overflow: 'hidden', display: 'inline-block' }}>
                <motion.span
                  className="leading-[1.08] font-bold inline-block"
                  style={{
                    fontFamily: '"Playfair Display", serif',
                    fontSize: 'clamp(2.6rem, 5.2vw, 5rem)',
                    color: gold ? '#E8BF65' : '#ffffff',
                    textShadow: gold ? '0 0 48px rgba(232,191,101,0.3)' : '0 2px 16px rgba(0,0,0,0.6)',
                  }}
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ delay: 0.3 + i * 0.14, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                >
                  {text}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* SUBTEXT */}
          <motion.p
            className="font-inter text-white/90 text-[16px] max-w-[500px] leading-[1.72] mb-8"
            style={{ textShadow: '0 1px 8px rgba(0,0,0,0.55)' }}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.7 }}
          >
            Discover handpicked homes, apartments, and premium properties across
            Nairobi's most sought-after neighbourhoods — verified listings, real guidance.
          </motion.p>

          {/* ── SEARCH BAR ── Home.com style: pill tabs + text input ── */}
          <motion.div
            className="w-full rounded-2xl overflow-hidden"
            style={{
              background: 'rgba(13,18,38,0.78)',
              backdropFilter: 'blur(32px)',
              WebkitBackdropFilter: 'blur(32px)',
              border: '1px solid rgba(214,168,79,0.32)',
              boxShadow: '0 8px 48px rgba(0,0,0,0.45)',
            }}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.25, duration: 0.7 }}
          >
            {/* Pill tabs */}
            <div className="flex gap-1 p-2 pb-0 border-b border-white/[0.07]">
              {TABS.map(tab => (
                <motion.button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2.5 rounded-t-xl font-manrope font-semibold text-[13px] transition-all ${
                    activeTab === tab
                      ? 'bg-[#D6A84F] text-[#16213E]'
                      : 'text-white/55 hover:text-white hover:bg-white/8'
                  }`}
                  whileTap={{ scale: 0.94 }}
                >
                  {tab}
                </motion.button>
              ))}
            </div>

            {/* Search input row */}
            <div className="flex items-center gap-3 px-4 py-3">
              <MapPin size={15} className="text-[#D6A84F] shrink-0" />
              <input
                type="text"
                placeholder={`Search ${activeTab === 'Short Stay' ? 'serviced apartments, AirBnB…' : activeTab === 'Rent' ? 'neighbourhood, estate, name…' : 'area, development, street…'}`}
                className="flex-1 bg-transparent text-white font-manrope text-[13.5px] outline-none placeholder:text-white/35 py-1"
              />
              <motion.button
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-manrope font-bold text-[13.5px] text-[#16213E] bg-[#D6A84F] shrink-0 shadow-lg"
                whileHover={{ scale: 1.04, boxShadow: '0 8px 28px rgba(214,168,79,0.65)' }}
                whileTap={{ scale: 0.96 }}
              >
                <Search size={14} /> Search
              </motion.button>
            </div>
          </motion.div>

          {/* QUICK STATS */}
          <motion.div
            className="flex flex-wrap justify-center lg:justify-start gap-x-8 gap-y-3 mt-10 pt-7 border-t border-white/20 w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.65, duration: 0.8 }}
          >
            {QUICK_STATS.map((s) => (
              <div key={s.label} className="text-center lg:text-left">
                <div
                  className="text-[#E8BF65] font-bold text-2xl leading-none"
                  style={{ fontFamily: '"Playfair Display", serif', textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}
                >
                  {s.value}
                </div>
                <div className="text-white/70 font-manrope text-[10px] uppercase tracking-[0.2em] mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT: Photo Card — pushed to right edge ── */}
        <motion.div
          className="hidden lg:block shrink-0 relative"
          style={{ width: '420px', marginRight: '-120px' }}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className="relative rounded-3xl overflow-hidden"
            style={{
              boxShadow: '0 32px 80px rgba(0,0,0,0.60)',
              border: '1px solid rgba(214,168,79,0.25)',
            }}
          >
            <img
              src={HANDOVER_IMG}
              alt="African family receiving home keys from Hirage Homes agent"
              className="w-full object-cover"
              style={{ height: '520px', objectPosition: 'center 22%' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

            {/* Bottom overlay */}
            <div
              className="absolute bottom-4 left-4 right-4 rounded-2xl p-4"
              style={{
                background: 'rgba(255,255,255,0.10)',
                backdropFilter: 'blur(14px)',
                border: '1px solid rgba(255,255,255,0.22)',
              }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#D6A84F] flex items-center justify-center shrink-0">
                  <CheckCircle size={18} className="text-white" />
                </div>
                <div>
                  <div className="text-white font-manrope font-bold text-[14px]">Keys Handed Over</div>
                  <div className="text-white/65 font-manrope text-[12px]">1,200+ Happy Families in Nairobi</div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating badge — top left */}
          <motion.div
            className="absolute -top-4 -left-5 bg-[#D6A84F] text-[#16213E] rounded-2xl px-4 py-3 shadow-[0_8px_28px_rgba(214,168,79,0.5)] z-10"
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
          >
            <div className="font-manrope font-bold text-[13px]">⭐ 4.9 Rating</div>
            <div className="font-manrope text-[11px] opacity-70">Client Satisfaction</div>
          </motion.div>

          {/* Floating badge — bottom right */}
          <motion.div
            className="absolute -bottom-3 -right-5 bg-white rounded-2xl px-4 py-3 shadow-[0_8px_28px_rgba(0,0,0,0.2)] z-10"
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 0.6 }}
          >
            <div className="font-manrope font-bold text-[#16213E] text-[13px]">🏠 47</div>
            <div className="font-manrope text-gray-500 text-[11px]">Areas Covered</div>
          </motion.div>
        </motion.div>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.div
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.3, duration: 0.6 }}
      >
        <span className="text-white/60 font-manrope text-[10px] tracking-[0.28em] uppercase"
          style={{ textShadow: '0 1px 6px rgba(0,0,0,0.6)' }}
        >Explore</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.9, ease: 'easeInOut' }}>
          <ArrowDown size={14} className="text-white/60" />
        </motion.div>
      </motion.div>
    </section>
  )
}
