import { useEffect, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export function MobileQuickBar() {
  const { t } = useLanguage();
  const [inputFocused, setInputFocused] = useState(false);

  // Hide bar whenever user is typing into a form field so it never covers inputs
  useEffect(() => {
    const checkFocus = () => {
      const el = document.activeElement;
      const isField =
        el instanceof HTMLInputElement ||
        el instanceof HTMLTextAreaElement ||
        el instanceof HTMLSelectElement;
      setInputFocused(isField);
    };

    window.addEventListener('focusin', checkFocus);
    window.addEventListener('focusout', checkFocus);
    return () => {
      window.removeEventListener('focusin', checkFocus);
      window.removeEventListener('focusout', checkFocus);
    };
  }, []);

  if (inputFocused) {
    return null;
  }

  return (
    <div
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[#D4AF6A]/30 bg-[#151715]/95 px-3 py-2 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <a
          href={SITE_CONFIG.contact.reservationPhoneHref}
          className="btn btn-outline flex-1 min-h-[48px] px-3 py-2 text-xs"
        >
          <Phone className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />
          <span>{t.footer.callBar}</span>
        </a>
        <a
          href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumberE164}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary flex-1 min-h-[48px] px-3 py-2 text-xs"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>{t.footer.whatsappBar}</span>
        </a>
      </div>
    </div>
  );
}
