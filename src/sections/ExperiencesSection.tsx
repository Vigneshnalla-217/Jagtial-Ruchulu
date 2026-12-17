import { motion, useReducedMotion } from 'framer-motion';
import { EXPERIENCES } from '../data/experiences';
import { fadeUpVariants, imageClipRevealVariants } from '../animations/motion';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { useLanguage } from '../context/LanguageContext';

export function ExperiencesSection() {
  const { lang, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="experiences" className="bg-[#14251D] text-[#F5F0E7] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF6A]">
            {t.experiences.kicker}
          </p>
          <h2 className="mt-3 font-serif font-normal text-[#F5F0E7]">
            {t.experiences.heading}
          </h2>
          <p className="mt-4 text-base leading-[1.6] text-[#F5F0E7]/85">
            {t.experiences.intro}
          </p>
        </div>

        <div className="mt-16 space-y-20">
          {EXPERIENCES.map((exp, idx) => {
            const isReversed = idx % 2 === 1;
            const title = lang === 'te' ? exp.titleTe : exp.title;
            const kicker = lang === 'te' ? exp.kickerTe : exp.kicker;
            const desc = lang === 'te' ? exp.descriptionTe : exp.description;

            return (
              <div
                key={exp.id}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <motion.div
                  initial={prefersReducedMotion ? false : 'hidden'}
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={imageClipRevealVariants}
                  className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : ''}`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D4AF6A]/30">
                    <ImageWithFallback
                      src={exp.image}
                      alt={exp.imageAlt}
                      width={exp.imageWidth}
                      height={exp.imageHeight}
                      loading="lazy"
                      containerClassName="h-full w-full"
                      className="h-full w-full object-cover"
                      fallbackTitle={title}
                    />
                  </div>
                </motion.div>

                <motion.div
                  initial={prefersReducedMotion ? false : 'hidden'}
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUpVariants}
                  className={`lg:col-span-5 ${isReversed ? 'lg:order-1' : ''}`}
                >
                  <span className="font-serif text-3xl text-[#D4AF6A] tabular-nums">
                    {exp.number}.
                  </span>
                  <p className="mt-3 text-xs font-medium tracking-[0.16em] uppercase text-[#D4AF6A]">
                    {kicker}
                  </p>
                  <h3 className="mt-2 font-serif font-normal text-[#F5F0E7]">
                    {title}
                  </h3>
                  <p className="mt-4 text-base leading-[1.6] text-[#F5F0E7]/85">
                    {desc}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
