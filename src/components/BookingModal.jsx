import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Calendar, Check } from 'lucide-react'
import { useBooking } from '../BookingContext'

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
const DAY_NAMES = ['Su','Mo','Tu','We','Th','Fr','Sa']
const TIME_SLOTS = ['9:00 AM','10:00 AM','11:00 AM','2:00 PM','3:00 PM','4:00 PM','5:00 PM']
const PROPERTY_TYPES = [
  'Apartment to Buy',
  'Apartment to Rent',
  'House / Villa to Buy',
  'House / Villa to Rent',
  'Short Stay / Serviced Apartment',
  'Commercial Property',
  "I'm not sure yet",
]

function CalendarPicker({ selected, onSelect }) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const [view, setView] = useState({ year: today.getFullYear(), month: today.getMonth() })

  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate()
  const firstDay   = new Date(view.year, view.month, 1).getDay()
  const cells = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)]
  const canGoPrev  = view.year > today.getFullYear() || view.month > today.getMonth()

  const isPast = (d) => d && new Date(view.year, view.month, d) < today
  const isSel  = (d) => d && selected &&
    selected.getDate() === d && selected.getMonth() === view.month && selected.getFullYear() === view.year

  const prev = () => setView(v => { const d = new Date(v.year, v.month - 1, 1); return { year: d.getFullYear(), month: d.getMonth() } })
  const next = () => setView(v => { const d = new Date(v.year, v.month + 1, 1); return { year: d.getFullYear(), month: d.getMonth() } })

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <button onClick={prev} disabled={!canGoPrev}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-20 disabled:cursor-not-allowed transition-colors">
          <ChevronLeft size={16} />
        </button>
        <span className="text-white font-manrope font-bold text-[14px]">{MONTHS[view.month]} {view.year}</span>
        <button onClick={next}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors">
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-1">
        {DAY_NAMES.map(d => (
          <div key={d} className="text-center text-white/30 font-manrope text-[11px] py-1">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => (
          <button
            key={i}
            disabled={!day || isPast(day)}
            onClick={() => day && !isPast(day) && onSelect(new Date(view.year, view.month, day))}
            className={`aspect-square rounded-lg text-[13px] font-manrope font-medium transition-all ${
              !day ? '' :
              isPast(day) ? 'text-white/15 cursor-not-allowed' :
              isSel(day)  ? 'bg-[#D6A84F] text-[#16213E] font-bold shadow-[0_2px_10px_rgba(214,168,79,0.45)]' :
              'text-white/75 hover:bg-white/10 hover:text-white cursor-pointer'
            }`}
          >{day}</button>
        ))}
      </div>
    </div>
  )
}

export default function BookingModal() {
  const { isOpen, closeModal } = useBooking()
  const [step, setStep]           = useState(1)
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [propertyType, setPropertyType] = useState('')
  const [name, setName]           = useState('')
  const [phone, setPhone]         = useState('')

  const reset = () => { setStep(1); setSelectedDate(null); setSelectedTime(null); setPropertyType(''); setName(''); setPhone('') }
  const handleClose = () => { closeModal(); reset() }
  const canProceed  = selectedDate && selectedTime

  const handleConfirm = () => {
    const dateStr = selectedDate?.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) ?? ''
    const msg = `Hi Hirage Homes! I'd like to book a property viewing.\n\nName: ${name || 'N/A'}\nPhone: ${phone || 'N/A'}\nPreferred Date: ${dateStr}\nPreferred Time: ${selectedTime}\nProperty Interest: ${propertyType || 'Not specified'}\n\nPlease confirm my booking. Thank you!`
    window.open(`https://wa.me/254708874904?text=${encodeURIComponent(msg)}`, '_blank')
    handleClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.68)', backdropFilter: 'blur(8px)' }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            className="w-full max-w-lg rounded-3xl overflow-hidden"
            style={{
              background: '#111B30',
              border: '1px solid rgba(214,168,79,0.28)',
              boxShadow: '0 32px 80px rgba(0,0,0,0.65)',
              maxHeight: '92vh',
              overflowY: 'auto',
            }}
            initial={{ scale: 0.9, y: 40, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 40, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-white/8">
              <div>
                <p className="text-[#D6A84F] font-manrope font-bold text-[10px] tracking-[0.22em] uppercase mb-1">Hirage Homes</p>
                <h3 className="text-white font-bold text-[19px]" style={{ fontFamily: '"Playfair Display", serif' }}>
                  Book a Property Viewing
                </h3>
              </div>
              <button onClick={handleClose}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-white/45 hover:text-white hover:bg-white/10 transition-colors">
                <X size={17} />
              </button>
            </div>

            {/* Step indicator */}
            <div className="flex items-center gap-2 px-6 pt-4 pb-1">
              {[1, 2].map((s, idx) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold transition-all ${
                    s < step  ? 'bg-[#D6A84F] text-[#16213E]' :
                    s === step ? 'bg-[#D6A84F]/15 border border-[#D6A84F]/55 text-[#D6A84F]' :
                    'bg-white/6 border border-white/12 text-white/30'
                  }`}>
                    {s < step ? <Check size={11} /> : s}
                  </div>
                  <span className={`font-manrope text-[12px] ${s === step ? 'text-white/75' : 'text-white/28'}`}>
                    {s === 1 ? 'Date & Time' : 'Your Details'}
                  </span>
                  {idx === 0 && <div className="w-6 h-px bg-white/12 mx-1" />}
                </div>
              ))}
            </div>

            {/* Body */}
            <div className="px-6 py-4">
              {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }} className="space-y-5">
                  <div className="rounded-2xl p-4" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                    <p className="text-white/40 font-manrope text-[10px] uppercase tracking-[0.18em] mb-3">Select a Date</p>
                    <CalendarPicker selected={selectedDate} onSelect={setSelectedDate} />
                  </div>

                  <div>
                    <p className="text-white/40 font-manrope text-[10px] uppercase tracking-[0.18em] mb-3">Preferred Time</p>
                    <div className="grid grid-cols-4 gap-2">
                      {TIME_SLOTS.map(t => (
                        <button key={t} onClick={() => setSelectedTime(t)}
                          className={`py-2.5 rounded-xl font-manrope font-semibold text-[12px] transition-all ${
                            selectedTime === t
                              ? 'bg-[#D6A84F] text-[#16213E] shadow-[0_2px_10px_rgba(214,168,79,0.35)]'
                              : 'bg-white/5 text-white/65 border border-white/10 hover:bg-white/10 hover:text-white'
                          }`}>{t}</button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }} className="space-y-4">
                  <div className="flex items-center gap-3 p-4 rounded-2xl" style={{ background: 'rgba(214,168,79,0.07)', border: '1px solid rgba(214,168,79,0.18)' }}>
                    <Calendar size={16} className="text-[#D6A84F] shrink-0" />
                    <div>
                      <div className="text-white font-manrope font-bold text-[13.5px]">
                        {selectedDate?.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
                      </div>
                      <div className="text-white/55 font-manrope text-[12px]">{selectedTime}</div>
                    </div>
                  </div>

                  {[
                    { label: 'Property Interest', el: (
                      <select value={propertyType} onChange={e => setPropertyType(e.target.value)}
                        className="w-full bg-white/5 border border-white/12 text-white font-manrope text-[13.5px] px-4 py-3 rounded-xl outline-none focus:border-[#D6A84F]/50 transition-colors appearance-none cursor-pointer">
                        <option value="" className="bg-[#16213E]">Select type…</option>
                        {PROPERTY_TYPES.map(p => <option key={p} value={p} className="bg-[#16213E]">{p}</option>)}
                      </select>
                    )},
                    { label: 'Your Name', el: (
                      <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. John Kamau"
                        className="w-full bg-white/5 border border-white/12 text-white font-manrope text-[13.5px] px-4 py-3 rounded-xl outline-none focus:border-[#D6A84F]/50 transition-colors placeholder:text-white/22" />
                    )},
                    { label: 'Phone Number', el: (
                      <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+254 712 345 678"
                        className="w-full bg-white/5 border border-white/12 text-white font-manrope text-[13.5px] px-4 py-3 rounded-xl outline-none focus:border-[#D6A84F]/50 transition-colors placeholder:text-white/22" />
                    )},
                  ].map(({ label, el }) => (
                    <div key={label}>
                      <label className="text-white/40 font-manrope text-[10px] uppercase tracking-[0.18em] mb-2 block">{label}</label>
                      {el}
                    </div>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-3 px-6 pb-6 pt-2">
              <button onClick={step === 1 ? handleClose : () => setStep(1)}
                className="px-5 py-2.5 rounded-xl font-manrope font-medium text-[13.5px] text-white/50 hover:text-white hover:bg-white/6 transition-colors">
                {step === 1 ? 'Cancel' : '← Back'}
              </button>

              {step === 1 ? (
                <motion.button
                  onClick={() => canProceed && setStep(2)}
                  disabled={!canProceed}
                  className={`px-7 py-2.5 rounded-xl font-manrope font-bold text-[13.5px] transition-all ${
                    canProceed ? 'bg-[#D6A84F] text-[#16213E] shadow-[0_4px_18px_rgba(214,168,79,0.32)]' : 'bg-white/6 text-white/25 cursor-not-allowed'
                  }`}
                  whileHover={canProceed ? { scale: 1.03 } : {}}
                  whileTap={canProceed ? { scale: 0.97 } : {}}
                >
                  Continue →
                </motion.button>
              ) : (
                <motion.button onClick={handleConfirm}
                  className="px-7 py-2.5 rounded-xl font-manrope font-bold text-[13.5px] bg-[#D6A84F] text-[#16213E] shadow-[0_4px_18px_rgba(214,168,79,0.32)]"
                  whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  Confirm on WhatsApp ✓
                </motion.button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
