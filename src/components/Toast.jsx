import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function Toast() {
  const { toast } = useAuth();
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[110] flex items-center gap-2.5 rounded-xl border border-primary/30 bg-card/95 backdrop-blur px-4 py-3 shadow-2xl shadow-black/60 max-w-[90vw]"
        >
          <CheckCircle2 size={18} className="text-primary shrink-0" />
          <span className="text-sm text-white">{toast}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
