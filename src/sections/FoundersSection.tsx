import { FOUNDERS } from '../data/founders';
import { FounderCard } from '../components/FounderCard';
import { useLanguage } from '../context/LanguageContext';

export function FoundersSection() {
  const { t } = useLanguage();

  return (
    <section id="founders" className="bg-[#14251D] text-[#F5F0E7] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF6A]">
            {t.founders.kicker}
          </p>
          <h2 className="mt-3 font-serif font-normal text-[#F5F0E7]">
            {t.founders.heading}
          </h2>
          <p className="mt-4 text-base leading-[1.6] text-[#F5F0E7]/85">
            {t.founders.intro}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
          {FOUNDERS.map((founder) => (
            <FounderCard key={founder.id} founder={founder} />
          ))}
        </div>
      </div>
    </section>
  );
}
