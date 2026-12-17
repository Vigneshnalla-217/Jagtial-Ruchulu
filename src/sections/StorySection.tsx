import { motion, useReducedMotion } from 'framer-motion';
import { fadeUpVariants, imageClipRevealVariants } from '../animations/motion';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { useLanguage } from '../context/LanguageContext';
import { SITE_MEDIA_DIMENSIONS } from '../data/photos';

export function StorySection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="story" className="bg-[#F5F0E7] text-[#151715] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy Column */}
          <motion.div
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariants}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#5C432D]">
                {t.story.kicker}
              </p>
              <h2 className="mt-4 font-serif font-normal text-[#14251D]">
                {t.story.heading}
              </h2>

              <p className="mt-6 text-base sm:text-lg leading-[1.6] text-[#151715]/90">
                {t.story.p1}
              </p>

              <p className="mt-4 text-base leading-[1.6] text-[#151715]/85">
                {t.story.p2}
              </p>
            </div>

            <div className="mt-10 space-y-6 border-t border-[#5C432D]/25 pt-8">
              {t.story.pillars.map((pillar) => (
                <div key={pillar.number} className="grid grid-cols-12 gap-4">
                  <span className="col-span-2 sm:col-span-1 font-serif text-xl font-semibold text-[#5C432D] tabular-nums">
                    {pillar.number}.
                  </span>
                  <div className="col-span-10 sm:col-span-11">
                    <h3 className="font-serif font-semibold text-[#14251D]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-base leading-[1.6] text-[#151715]/85">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Editorial Photography Column */}
          <motion.div
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={imageClipRevealVariants}
            className="lg:col-span-6 flex flex-col gap-5"
          >
            <div className="relative flex-1 overflow-hidden border border-[#5C432D]/30">
              <ImageWithFallback
                src="/src/assets/images/dish_bagara_thali_1797489389282.jpg"
                alt="Traditional Telangana Bhojanam thali served on hammered brassware"
                width={SITE_MEDIA_DIMENSIONS.bagaraThali.width}
                height={SITE_MEDIA_DIMENSIONS.bagaraThali.height}
                loading="lazy"
                containerClassName="h-full min-h-[360px] lg:min-h-[520px] w-full"
                className="h-full w-full object-cover"
                fallbackTitle="Telangana Heritage Thali"
              />
            </div>

            <p className="border-t border-[#5C432D]/25 pt-3 text-xs font-medium text-[#5C432D]">
              {t.story.imageCaption}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
