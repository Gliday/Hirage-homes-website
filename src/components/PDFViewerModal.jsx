import { motion, AnimatePresence } from 'framer-motion'
import { X, Download } from 'lucide-react'

export default function PDFViewerModal({ file, title, onClose }) {
  return (
    <AnimatePresence>
      {file && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.72)', backdropFilter: 'blur(10px)' }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-4xl flex flex-col rounded-3xl overflow-hidden"
            style={{
              height: '90vh',
              background: '#111B30',
              border: '1px solid rgba(214,168,79,0.25)',
              boxShadow: '0 32px 80px rgba(0,0,0,0.7)',
            }}
            initial={{ scale: 0.92, y: 40, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 40, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0">
              <div>
                <p className="text-[#D6A84F] font-manrope font-bold text-[10px] tracking-[0.2em] uppercase mb-0.5">Property Brochure</p>
                <h3 className="text-white font-bold text-[16px]" style={{ fontFamily: '"Playfair Display", serif' }}>{title}</h3>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={file} download
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl font-manrope font-semibold text-[12.5px] text-white/70 border border-white/15 hover:text-white hover:border-white/30 transition-colors"
                  onClick={e => e.stopPropagation()}
                >
                  <Download size={13} /> Download
                </a>
                <button onClick={onClose}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-white/45 hover:text-white hover:bg-white/10 transition-colors">
                  <X size={17} />
                </button>
              </div>
            </div>

            {/* PDF iframe */}
            <iframe
              src={file}
              title={title}
              className="flex-1 w-full"
              style={{ border: 'none', background: '#1a1a1a' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
