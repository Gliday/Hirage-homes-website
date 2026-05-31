import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const STATS = [
  { end: 2400, suffix: '+', label: 'Active Listings',   icon: '🏠' },
  { end: 1200, suffix: '+', label: 'Happy Clients',     icon: '🤝' },
  { end: 47,   suffix: '',  label: 'Neighbourhoods',    icon: '📍' },
  { end: 8,    suffix: ' Yrs', label: 'Of Excellence', icon: '⭐' },
]

const BADGES = [
  'Verified Listings','Transparent Pricing','Expert Agents','Nairobi Specialists',
  'Diaspora Friendly','24/7 Support','No Hidden Fees','Site Visits Arranged',
  'Verified Listings','Transparent Pricing','Expert Agents','Nairobi Specialists',
  'Diaspora Friendly','24/7 Support','No Hidden Fees','Site Visits Arranged',
]

function Counter({ end, suffix, isInView }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!isInView) return
    const dur = 2000
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1)
      setCount(Math.round((1 - Math.pow(1 - p, 4)) * end))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [isInView, end])
  return <>{count.toLocaleString()}{suffix}</>
}

export default function StatsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.25 })

  return (
    <section className="bg-[#0f2137] py-20 overflow-hidden">
      <div ref={ref} className="max-w-6xl mx-auto px-6 lg:px-10">

        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {/* ── COLOUR PALETTE CALLOUT ── */}
          <div className="inline-flex flex-wrap justify-center gap-3 mb-10 p-5 rounded-2xl border border-white/10 bg-white/[0.03]">
            {[
              { name: 'Deep Navy',     hex: '#0f2137', text: 'white' },
              { name: 'Nairobi Gold',  hex: '#c9983a', text: '#0f2137' },
              { name: 'Forest Green',  hex: '#1a4d35', text: 'white' },
              { name: 'Sunset Amber',  hex: '#d4772a', text: 'white' },
              { name: 'Warm Ivory',    hex: '#f7f3ec', text: '#0f2137' },
            ].map((c) => (
              <div key={c.name} className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg shadow-md border border-white/10 shrink-0" style={{ background: c.hex }} />
                <div>
                  <div className="font-manrope font-bold text-white/90 text-[11px] leading-none">{c.name}</div>
                  <div className="font-manrope text-white/45 text-[10px] tracking-widest mt-0.5">{c.hex}</div>
                </div>
              </div>
            ))}
          </div>

          <p className="font-manrope font-bold text-[#c9983a] text-[11px] tracking-[0.22em] uppercase mb-3">By the Numbers</p>
          <h2
            className="text-white font-bold"
            style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(1.9rem, 4vw, 2.9rem)' }}
          >
            Nairobi's Most Trusted Real Estate Partner
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS.map((s, i) => (
            <motion.div
              key={i}
              className="rounded-2xl p-7 text-center cursor-default transition-all duration-300"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)' }}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.7 }}
              whileHover={{ background: 'rgba(201,152,58,0.10)', borderColor: 'rgba(201,152,58,0.35)' }}
            >
              <div className="text-3xl mb-3">{s.icon}</div>
              <div
                className="text-[#e2b84a] font-bold leading-none mb-2"
                style={{ fontFamily: '"Playfair Display", serif', fontSize: 'clamp(2.2rem, 5vw, 3.4rem)' }}
              >
                <Counter end={s.end} suffix={s.suffix} isInView={isInView} />
              </div>
              {/* ── FIXED: was text-white/40 (too faint) ── */}
              <div className="text-white/70 font-manrope font-semibold text-[13px] uppercase tracking-wider">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* TRUST MARQUEE */}
      <div className="mt-16 border-t border-b border-white/8 py-3.5 overflow-hidden">
        <div className="flex w-max animate-marquee">
          {BADGES.map((b, i) => (
            <span key={i} className="flex items-center gap-3 px-7 font-manrope font-semibold text-[12px] text-white/55 uppercase tracking-widest whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c9983a] shrink-0" />
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
