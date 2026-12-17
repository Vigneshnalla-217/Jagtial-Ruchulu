import { motion, useReducedMotion } from 'framer-motion';
import { MenuItem } from '../types/restaurant';
import { DietaryMark } from './DietaryMark';
import { ImageWithFallback } from './ImageWithFallback';
import { LUXURY_EASE } from '../animations/motion';
import { useLanguage } from '../context/LanguageContext';

interface FoodCardProps {
  item: MenuItem;
  categoryName: string;
}

export function FoodCard({ item, categoryName }: FoodCardProps) {
  const { lang, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const dishName = lang === 'te' ? item.nameTe : item.name;
  const dishDesc = lang === 'te' ? item.descriptionTe : item.description;
  const dishAlt = lang === 'te' ? item.imageAltTe : item.imageAlt;
  const specialLabel = lang === 'te' ? item.specialLabelTe : item.specialLabel;

  const formattedPrice =
    item.priceInr !== null ? `₹${item.priceInr.toLocaleString('en-IN')}` : t.menu.priceAsk;

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: LUXURY_EASE }}
      className="group flex flex-col overflow-hidden border border-[#D4AF6A]/25 bg-[#14251D]/45 transition-colors duration-200 hover:border-[#D4AF6A]/65"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <ImageWithFallback
          src={item.image}
          alt={dishAlt}
          width={item.imageWidth ?? 1200}
          height={item.imageHeight ?? 900}
          loading="lazy"
          containerClassName="h-full w-full"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          fallbackTitle={dishName}
          fallbackSubtitle={item.image === null ? t.menu.photoComingSoon : undefined}
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#D4AF6A]">
            <div className="flex items-center gap-2">
              <span>{categoryName}</span>
              {specialLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#F5F0E7]/90">{specialLabel}</span>
                </>
              )}
            </div>
            <DietaryMark type={item.dietary} />
          </div>

          <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-[#F5F0E7]">
            {dishName}
          </h3>

          <p className="mt-2 text-base leading-[1.6] text-[#F5F0E7]/85">
            {dishDesc}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#D4AF6A]/20 pt-4 text-xs">
          <span className="font-semibold tracking-wide text-[#D4AF6A] tabular-nums">
            {formattedPrice}
          </span>
          {item.photoCredit && (
            <span className="truncate text-[#F5F0E7]/75" title={`${item.photoCredit} · ${item.photoLicense}`}>
              {item.photoCredit} · {item.photoLicense}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
