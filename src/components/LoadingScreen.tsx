import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LUXURY_EASE } from '../animations/motion';
import { useLanguage } from '../context/LanguageContext';

interface LoadingScreenProps {
  onComplete?: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      onComplete?.();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 750);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="brand-curtain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: LUXURY_EASE } }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14251D] text-[#F5F0E7]"
          aria-label={`Loading ${t.brandName}`}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="flex flex-col items-center text-center px-6"
          >
            <div className="mb-5 flex h-16 w-16 items-center justify-center border border-[#D4AF6A]/75">
              <span className="font-serif text-2xl tracking-wider text-[#D4AF6A]">JR</span>
            </div>
            <p className="font-serif text-3xl tracking-[0.14em] uppercase text-[#F5F0E7]">
              {t.brandName}
            </p>
            <div className="mt-4 h-px w-24 bg-[#D4AF6A]/60" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
