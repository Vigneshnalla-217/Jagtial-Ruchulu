import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { GalleryCategory } from '../types/restaurant';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { LightboxModal } from '../components/LightboxModal';
import { useLanguage } from '../context/LanguageContext';

export function GallerySection() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filters: { id: GalleryCategory; label: string }[] = [
    { id: 'all', label: t.gallery.filters.all },
    { id: 'food', label: t.gallery.filters.food },
    { id: 'interior', label: t.gallery.filters.interior },
    { id: 'events', label: t.gallery.filters.events },
  ];

  const visibleItems = useMemo(() => {
    if (filter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + visibleItems.length) % visibleItems.length);
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % visibleItems.length);
  };

  return (
    <section id="gallery" className="bg-[#F5F0E7] text-[#151715] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#5C432D]/25 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#5C432D]">
              {t.gallery.kicker}
            </p>
            <h2 className="mt-3 font-serif font-normal text-[#14251D]">
              {t.gallery.heading}
            </h2>
            <p className="mt-3 text-base leading-[1.6] text-[#151715]/85">
              {t.gallery.intro}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Gallery category filters"
            className="flex flex-nowrap items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible"
          >
            {filters.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => {
                  setFilter(tab.id);
                  setLightboxIndex(null);
                }}
                className={`filter-chip ${
                  filter === tab.id
                    ? 'bg-[#14251D] text-[#F5F0E7] border border-[#14251D]'
                    : 'border border-[#14251D]/45 text-[#14251D] hover:border-[#14251D] hover:bg-[#14251D]/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Gallery */}
        <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {visibleItems.map((item, idx) => {
            const title = lang === 'te' ? item.titleTe : item.title;
            const categoryLabel = lang === 'te' ? item.categoryLabelTe : item.categoryLabel;

            return (
              <figure
                key={item.id}
                className="break-inside-avoid overflow-hidden border border-[#5C432D]/25 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative block w-full text-left focus-visible:outline-2 focus-visible:outline-[#14251D]"
                  aria-label={`${t.gallery.viewFullScreen}: ${title}`}
                >
                  <ImageWithFallback
                    src={item.image}
                    alt={item.imageAlt}
                    width={item.imageWidth}
                    height={item.imageHeight}
                    loading="lazy"
                    containerClassName={`${item.aspectClass} w-full`}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    fallbackTitle={title}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#151715]/80 text-[#F5F0E7] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </button>
                <figcaption className="p-4 sm:p-5">
                  <p className="text-xs font-medium text-[#5C432D]">
                    {categoryLabel}
                    {item.credit ? ` · ${item.credit}` : ''}
                  </p>
                  <p className="mt-1 font-serif text-xl font-medium text-[#14251D]">
                    {title}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      <LightboxModal
        items={visibleItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
