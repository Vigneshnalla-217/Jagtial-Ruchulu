import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { LUXURY_EASE } from '../animations/motion';
import { useLanguage } from '../context/LanguageContext';
import { SITE_MEDIA_DIMENSIONS } from '../data/photos';

export function HeroSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 700], [0, prefersReducedMotion ? 0 : 120]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#14251D] pt-20 pb-16"
    >
      {/* Parallax Cinematic Backdrop with eager high-priority load */}
      <motion.div
        style={{ y: parallaxY }}
        aria-hidden="true"
        className="absolute inset-0 -top-12 -bottom-12"
      >
        <img
          src="/src/assets/images/hero_telangana_feast_1797489388235.jpg"
          alt="Authentic Telangana dining spread with Bagara rice, Natu Kodi Pulusu, and Jonna Rotte"
          width={SITE_MEDIA_DIMENSIONS.heroFeast.width}
          height={SITE_MEDIA_DIMENSIONS.heroFeast.height}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#151715] via-[#14251D]/65 to-[#151715]/75" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 text-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
        >
          <div className="mx-auto mb-6 inline-flex flex-col items-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center border border-[#D4AF6A]/75 bg-[#14251D]/75 backdrop-blur-sm">
              <span className="font-serif text-lg tracking-wider text-[#D4AF6A]">JR</span>
            </div>
            <p className="text-xs sm:text-sm tracking-[0.2em] uppercase text-[#D4AF6A]">
              {t.brandSubtitle} · {t.cityRegion}
            </p>
          </div>

          <h1 className="mx-auto max-w-3xl font-serif font-normal text-[#F5F0E7]">
            {t.hero.heading}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-[1.6] text-[#F5F0E7]/90">
            {t.hero.description}
          </p>

          <p className="mt-4 font-serif text-lg sm:text-xl italic text-[#D4AF6A]">
            “{t.tagline}”
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#menu"
              className="btn btn-primary w-full sm:w-auto"
            >
              {t.hero.exploreMenu}
            </a>
            <a
              href="#reserve"
              className="btn btn-outline w-full sm:w-auto"
            >
              {t.hero.reserveTable}
            </a>
          </div>
        </motion.div>
      </div>

      <a
        href="#story"
        aria-label={t.hero.scroll}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 inline-flex min-h-[44px] flex-col items-center justify-center gap-1 px-3 text-xs tracking-[0.18em] uppercase text-[#F5F0E7]/85 transition-colors hover:text-[#D4AF6A]"
      >
        <span>{t.hero.scroll}</span>
        <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
