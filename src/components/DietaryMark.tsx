import { DietaryType } from '../types/restaurant';
import { useLanguage } from '../context/LanguageContext';

interface DietaryMarkProps {
  type: DietaryType;
  showLabel?: boolean;
}

export function DietaryMark({ type, showLabel = true }: DietaryMarkProps) {
  const { t } = useLanguage();
  const isVeg = type === 'veg';

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-[#F5F0E7]/90">
      <span
        aria-hidden="true"
        className={`inline-flex h-4 w-4 items-center justify-center border ${
          isVeg ? 'border-emerald-400' : 'border-red-400'
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full ${
            isVeg ? 'bg-emerald-400' : 'bg-red-400'
          }`}
        />
      </span>
      {showLabel && <span>{isVeg ? t.menu.vegLabel : t.menu.nonVegLabel}</span>}
    </span>
  );
}
