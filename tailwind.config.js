/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        manrope: ['Manrope', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        /* ── NAIROBI GOLD PALETTE ── */
        navy:    { DEFAULT: '#0f2137', light: '#1a3c5e', dark: '#070f1a' },
        gold:    { DEFAULT: '#c9983a', light: '#e2b84a', dim: '#a0762c' },
        forest:  { DEFAULT: '#1a4d35', light: '#256647' },
        amber:   { DEFAULT: '#d4772a', light: '#e8932a' },
        ivory:   { DEFAULT: '#f7f3ec', warm: '#f0ebe0' },
      },
      animation: {
        float:        'float 5s ease-in-out infinite',
        marquee:      'marquee 35s linear infinite',
        'pin-drop':   'pinDrop 0.6s cubic-bezier(0.16,1,0.3,1) both',
        'pin-float':  'pinFloat 3s ease-in-out infinite',
        'rise':       'rise var(--dur,9s) var(--delay,0s) ease-in infinite',
        'shimmer':    'shimmer 3s ease-in-out infinite',
        'skyline-in': 'skylineIn 1.5s ease-out both',
      },
      keyframes: {
        float:      { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-18px)' } },
        marquee:    { '0%': { transform: 'translateX(0%)' }, '100%': { transform: 'translateX(-50%)' } },
        pinDrop:    { from: { opacity: '0', transform: 'translateY(-30px) scale(0.6)' }, to: { opacity: '1', transform: 'translateY(0) scale(1)' } },
        pinFloat:   { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-7px)' } },
        rise: {
          '0%':   { transform: 'translateY(0) scale(1)', opacity: '0' },
          '5%':   { opacity: '0.9' },
          '90%':  { opacity: '0.6' },
          '100%': { transform: 'translateY(-110vh) scale(0.4)', opacity: '0' },
        },
        shimmer: {
          '0%,100%': { opacity: '0.4' },
          '50%':     { opacity: '1' },
        },
        skylineIn: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
