import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../types/restaurant';
import { useLanguage } from '../context/LanguageContext';

interface LightboxModalProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function LightboxModal({
  items,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxModalProps) {
  const { lang, t } = useLanguage();
  const touchStartX = useRef<number | null>(null);

  // Lock page scroll while lightbox is open and bind keyboard arrows/escape
  useEffect(() => {
    if (currentIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, onClose, onPrev, onNext]);

  if (currentIndex === null || !items[currentIndex]) {
    return null;
  }

  const item = items[currentIndex];
  const title = lang === 'te' ? item.titleTe : item.title;
  const categoryLabel = lang === 'te' ? item.categoryLabelTe : item.categoryLabel;
  const caption = lang === 'te' ? item.captionTe : item.caption;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (delta > 50) onPrev();
    if (delta < -50) onNext();
    touchStartX.current = null;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#151715]/95 p-4 sm:p-8 text-[#F5F0E7] backdrop-blur-md"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="text-xs tracking-wider uppercase text-[#D4AF6A] tabular-nums">
          <span>
            {currentIndex + 1} / {items.length}
          </span>
          <span className="mx-2" aria-hidden="true">
            ·
          </span>
          <span>{categoryLabel}</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t.gallery.closeLightbox}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF6A]/55 text-[#F5F0E7] transition-colors hover:border-[#D4AF6A] hover:bg-[#D4AF6A] hover:text-[#151715]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Image Frame */}
      <div className="relative mx-auto my-4 flex max-h-[70vh] w-full max-w-5xl items-center justify-center">
        <button
          type="button"
          onClick={onPrev}
          aria-label={t.gallery.prevImage}
          className="absolute left-2 sm:left-4 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF6A]/60 bg-[#151715]/85 text-[#F5F0E7] transition-colors hover:border-[#D4AF6A] hover:bg-[#D4AF6A] hover:text-[#151715]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <img
          src={item.image}
          alt={item.imageAlt}
          width={item.imageWidth}
          height={item.imageHeight}
          referrerPolicy="no-referrer"
          className="max-h-[68vh] w-auto max-w-full border border-[#D4AF6A]/35 object-contain"
        />

        <button
          type="button"
          onClick={onNext}
          aria-label={t.gallery.nextImage}
          className="absolute right-2 sm:right-4 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF6A]/60 bg-[#151715]/85 text-[#F5F0E7] transition-colors hover:border-[#D4AF6A] hover:bg-[#D4AF6A] hover:text-[#151715]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Caption */}
      <div className="mx-auto max-w-2xl text-center">
        <h3 className="font-serif text-2xl text-[#F5F0E7]">{title}</h3>
        <p className="mt-1 text-base text-[#F5F0E7]/85">{caption}</p>
        {item.credit && (
          <p className="mt-1 text-xs text-[#D4AF6A]">{item.credit}</p>
        )}
      </div>
    </div>
  );
}
