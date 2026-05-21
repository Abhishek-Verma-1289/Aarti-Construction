import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

interface FloatingImageModalProps {
  open: boolean;
  title: string;
  image: string;
  caption?: string;
  onClose: () => void;
}

export default function FloatingImageModal({ open, title, image, caption, onClose }: FloatingImageModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/35 px-4 py-8 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
            className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-lg ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:bg-white"
              aria-label="Close image preview"
            >
              <X size={18} />
            </button>

            <div className="grid gap-0 lg:grid-cols-[1.4fr_0.6fr]">
              <div className="bg-slate-100">
                <img src={image} alt={title} className="h-[60vh] w-full object-cover lg:h-full" />
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Preview</p>
                  <h3 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">{title}</h3>
                  {caption && <p className="mt-3 text-sm leading-6 text-slate-600">{caption}</p>}
                  <div className="mt-5 space-y-3 rounded-3xl bg-slate-50 p-4 text-sm text-slate-600 ring-1 ring-slate-200">
                    <p>Real construction photo shown in a floating modal.</p>
                    <p>Click anywhere outside the image or the close button to dismiss.</p>
                  </div>
                </div>
                <div className="mt-6 rounded-3xl bg-gradient-to-br from-sky-50 to-emerald-50 p-4 ring-1 ring-slate-200">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Demo visual</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Used across the landing page, cards, project view, and gallery so the app feels complete.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
