import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const STATS = [
  { end: 2400, suffix: '+', label: 'Active Listings',    desc: 'Verified properties across Nairobi' },
  { end: 1200, suffix: '+', label: 'Happy Clients',      desc: 'Families who found their perfect home' },
  { end: 47,   suffix: '',  label: 'Neighbourhoods',      desc: 'Areas covered across the city' },
  { end: 8,    suffix: '',  label: 'Years of Excellence', desc: 'Trusted by Nairobi since 2016' },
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
    const dur = 1800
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
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section className="bg-[#0D1523] overflow-hidden">

      {/* Top gold rule */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#D6A84F]/40 to-transparent" />

      {/* Main stats grid */}
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-16 py-20 lg:py-28">

        {/* Eyebrow */}
        <motion.div
          className="flex items-center gap-4 mb-16"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="block w-10 h-px bg-[#D6A84F]" />
          <span className="font-manrope font-bold text-[#D6A84F] text-[11px] tracking-[0.26em] uppercase">
            By The Numbers
          </span>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => {
            const cls = ['px-5 sm:px-6 lg:px-8 pb-10 lg:pb-0']
            if (i === 0) cls.push('lg:pl-0')
            if (i % 2 === 1) cls.push('border-l border-white/[0.08]')
            if (i >= 2) cls.push('border-t border-white/[0.08] pt-10 lg:pt-0 lg:border-t-0')
            if (i === 2) cls.push('lg:border-l lg:border-white/[0.08]')
            return (
            <motion.div
              key={i}
              className={cls.join(' ')}
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.11, duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Large number */}
              <div
                className="font-bold leading-none mb-3"
                style={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize: 'clamp(3.8rem, 7vw, 6.5rem)',
                  color: '#E8BF65',
                  textShadow: '0 0 60px rgba(214,168,79,0.15)',
                }}
              >
                <Counter end={s.end} suffix={s.suffix} isInView={isInView} />
              </div>

              {/* Label */}
              <div
                className="font-manrope font-bold text-white text-[14px] mb-1.5 uppercase tracking-wider"
              >
                {s.label}
              </div>

              {/* Desc */}
              <div className="font-inter text-white/40 text-[12.5px] leading-relaxed">
                {s.desc}
              </div>

              {/* Animated underline */}
              <motion.div
                className="mt-5 h-px bg-[#D6A84F]/40"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.3 + i * 0.11, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left' }}
              />
            </motion.div>
            )
          })}
        </div>
      </div>

      {/* Trust marquee */}
      <div className="border-t border-white/6 py-3.5 overflow-hidden">
        <div className="flex w-max" style={{ animation: 'marquee 32s linear infinite' }}>
          {BADGES.map((b, i) => (
            <span key={i} className="flex items-center gap-3 px-7 font-manrope font-semibold text-[11px] text-white/40 uppercase tracking-widest whitespace-nowrap">
              <span className="w-1 h-1 rounded-full bg-[#D6A84F]/60 shrink-0" />
              {b}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom gold rule */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#D6A84F]/20 to-transparent" />
    </section>
  )
}
