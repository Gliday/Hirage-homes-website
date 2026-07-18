import { motion } from 'framer-motion'
import { asset } from '../assetUrl'

/* ── Particle field – predetermined positions for performance ── */
const PARTICLES = [
  { id:1,  l:'6%',  dur:'9s',  delay:'0s',    s:3 },
  { id:2,  l:'13%', dur:'7s',  delay:'1.8s',  s:2 },
  { id:3,  l:'21%', dur:'11s', delay:'0.5s',  s:3.5 },
  { id:4,  l:'29%', dur:'8s',  delay:'3.2s',  s:2 },
  { id:5,  l:'37%', dur:'10s', delay:'1.1s',  s:3 },
  { id:6,  l:'44%', dur:'7s',  delay:'4.5s',  s:2.5 },
  { id:7,  l:'52%', dur:'9s',  delay:'0.8s',  s:2 },
  { id:8,  l:'60%', dur:'8s',  delay:'2.6s',  s:3.5 },
  { id:9,  l:'68%', dur:'11s', delay:'1.4s',  s:2 },
  { id:10, l:'76%', dur:'7s',  delay:'3.9s',  s:3 },
  { id:11, l:'83%', dur:'9s',  delay:'0.3s',  s:2.5 },
  { id:12, l:'91%', dur:'8s',  delay:'5.1s',  s:2 },
  { id:13, l:'4%',  dur:'10s', delay:'6.0s',  s:3 },
  { id:14, l:'32%', dur:'7s',  delay:'2.2s',  s:2 },
  { id:15, l:'57%', dur:'9s',  delay:'4.0s',  s:3 },
  { id:16, l:'74%', dur:'8s',  delay:'1.0s',  s:2.5 },
  { id:17, l:'96%', dur:'11s', delay:'3.5s',  s:2 },
]

/* ── Property location pins ── */
const PINS = [
  { id:1, left:'11%', label:'Kilimani',   delay:0.2 },
  { id:2, left:'28%', label:'Kileleshwa', delay:1.0 },
  { id:3, left:'46%', label:'Lavington',  delay:0.5 },
  { id:4, left:'64%', label:'Westlands',  delay:1.6 },
  { id:5, left:'81%', label:'Karen',      delay:0.9 },
]

/* ── Nairobi skyline SVG silhouette ── */
function NairobiSkyline() {
  return (
    <svg
      viewBox="0 0 1440 160"
      preserveAspectRatio="xMidYMax meet"
      className="w-full"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="
          M0,160 L0,138 L28,138 L28,124 L52,124 L52,110 L76,110 L76,95
          L96,95 L96,78 L104,78

          L104,52 L106,48 L110,44 L116,42 L122,44 L126,48 L128,52
          L128,78 L138,78

          L138,88 L154,88 L154,74 L170,74 L170,62 L176,58 L180,55
          L184,53 L188,52 L192,53 L196,55 L200,58 L204,62
          L204,62 L204,40 L206,32 L208,24 L210,18 L212,13 L214,9
          L216,6  L218,4  L220,2  L222,1  L224,1  L226,2  L228,4
          L230,6  L232,10 L234,14 L236,18 L238,25 L240,33 L240,62
          L248,62

          L248,75 L268,75 L268,60 L290,60 L290,72
          L310,72 L310,85 L328,85 L328,72 L346,72
          L346,88 L370,88 L370,96 L394,96
          L394,108 L418,108 L418,116 L444,116
          L444,108 L470,108 L470,118 L498,118
          L498,126 L526,126 L526,118 L554,118
          L554,128 L582,128 L582,120 L610,120
          L610,130 L640,130 L640,122 L670,122
          L670,132 L700,132 L700,124 L730,124
          L730,134 L762,134 L762,126 L794,126
          L794,136 L828,136 L828,128 L862,128
          L862,138 L898,138 L898,130 L934,130
          L934,140 L972,140 L972,133 L1010,133
          L1010,142 L1050,142 L1050,136 L1090,136
          L1090,144 L1130,144 L1130,138 L1170,138
          L1170,146 L1212,146 L1212,140 L1254,140
          L1254,148 L1298,148 L1298,142 L1342,142
          L1342,150 L1388,150 L1388,145 L1440,145
          L1440,160 Z
        "
      />
    </svg>
  )
}

/* ── Map pin SVG icon ── */
function PinIcon({ size = 22 }) {
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 22 28" fill="none" aria-hidden="true">
      <path
        d="M11 0C6.03 0 2 4.03 2 9c0 7 9 19 9 19s9-12 9-19c0-4.97-4.03-9-9-9z"
        fill="currentColor"
      />
      <circle cx="11" cy="9" r="3.5" fill="white" fillOpacity="0.9" />
    </svg>
  )
}

/* ── Floating house icon ── */
function HouseIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path d="M14 3L2 13h3v12h7v-8h4v8h7V13h3L14 3z" fill="currentColor" />
    </svg>
  )
}

/* ── Main exported component ── */
export default function KenyaAnimationBg({ nightBg = false }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }} aria-hidden="true">

      {/* Optional night city photo layer */}
      {nightBg && (
        <>
          <img
            src={asset('/images/bg/nairobi-night.jpg')}
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-[#16213E]/70" />
        </>
      )}

      {/* Radial warm glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_60%,rgba(214,168,79,0.06)_0%,transparent_70%)]" />

      {/* Gold rising particles */}
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="particle absolute bottom-0 rounded-full bg-[#D6A84F]"
          style={{
            left: p.l,
            width: `${p.s}px`,
            height: `${p.s}px`,
            '--dur': p.dur,
            '--delay': p.delay,
            opacity: 0,
          }}
        />
      ))}

      {/* Floating property location pins */}
      <div className="absolute top-[12%] left-0 right-0">
        {PINS.map((pin) => (
          <motion.div
            key={pin.id}
            className="absolute flex flex-col items-center gap-1"
            style={{ left: pin.left }}
            initial={{ opacity: 0, y: -20, scale: 0.6 }}
            animate={{ opacity: 1, y: 0,  scale: 1 }}
            transition={{ delay: pin.delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* floating loop */}
            <motion.div
              className="text-[#D6A84F] opacity-60"
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 2.8 + pin.id * 0.3, ease: 'easeInOut', delay: pin.delay }}
            >
              <PinIcon size={20} />
            </motion.div>
            <span className="font-manrope font-bold text-[10px] tracking-widest uppercase text-[#D6A84F]/50 whitespace-nowrap">
              {pin.label}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Floating house icons */}
      {[
        { left: '8%',  top: '38%', delay: 1.2, size: 22 },
        { left: '34%', top: '52%', delay: 2.8, size: 18 },
        { left: '58%', top: '44%', delay: 0.6, size: 24 },
        { left: '80%', top: '35%', delay: 3.5, size: 20 },
      ].map((h, i) => (
        <motion.div
          key={i}
          className="absolute text-[#D6A84F] opacity-[0.12]"
          style={{ left: h.left, top: h.top }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.12, scale: 1 }}
          transition={{ delay: h.delay, duration: 0.8 }}
        >
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, 3, 0, -3, 0] }}
            transition={{ repeat: Infinity, duration: 5 + i, ease: 'easeInOut', delay: h.delay }}
          >
            <HouseIcon size={h.size} />
          </motion.div>
        </motion.div>
      ))}

      {/* Nairobi skyline silhouette at bottom */}
      <div className="absolute bottom-0 left-0 right-0 text-[#D6A84F] opacity-[0.08] animate-skyline-in">
        <NairobiSkyline />
      </div>

      {/* Subtle horizontal divider lines (map grid feel) */}
      {[25, 50, 75].map((y) => (
        <div
          key={y}
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D6A84F]/8 to-transparent"
          style={{ top: `${y}%` }}
        />
      ))}
    </div>
  )
}
