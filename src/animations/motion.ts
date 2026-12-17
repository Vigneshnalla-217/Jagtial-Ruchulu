import type { Transition, Variants } from 'framer-motion';

export const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

export const editorialTransition: Transition = {
  duration: 0.75,
  ease: LUXURY_EASE,
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: LUXURY_EASE },
  },
};

export const imageClipRevealVariants: Variants = {
  hidden: { opacity: 0, scale: 1.04 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease: LUXURY_EASE },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};
