import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  onNavigate?: (href: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.story, href: '#story' },
    { label: t.nav.menu, href: '#menu' },
    { label: t.nav.experiences, href: '#experiences' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.founders, href: '#founders' },
    { label: t.nav.contact, href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock page scroll while mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigate?.(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#151715]/95 backdrop-blur-md border-b border-[#D4AF6A]/25'
            : 'bg-gradient-to-b from-[#151715]/85 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 lg:h-20 max-w-7xl items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            onClick={() => handleLinkClick('#home')}
            className="font-serif text-xl sm:text-2xl font-semibold tracking-wider text-[#F5F0E7] whitespace-nowrap shrink-0 hover:text-[#D4AF6A] transition-colors"
          >
            {t.brandName}
          </a>

          {/* Zone 2: Clean single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-6 text-sm font-medium text-[#F5F0E7]/90"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#D4AF6A] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#D4AF6A] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Switch + Primary Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label="Language switch"
              className="inline-flex items-center rounded-full border border-[#D4AF6A]/45 bg-[#14251D]/70 p-0.5"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`min-h-[38px] rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  lang === 'en'
                    ? 'bg-[#D4AF6A] text-[#151715]'
                    : 'text-[#F5F0E7]/90 hover:text-[#D4AF6A]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('te')}
                aria-pressed={lang === 'te'}
                className={`min-h-[38px] rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  lang === 'te'
                    ? 'bg-[#D4AF6A] text-[#151715]'
                    : 'text-[#F5F0E7]/90 hover:text-[#D4AF6A]'
                }`}
              >
                తెలుగు
              </button>
            </div>

            <a
              href="#reserve"
              onClick={() => handleLinkClick('#reserve')}
              className="btn btn-primary hidden sm:inline-flex text-xs px-5"
            >
              {t.nav.reserveTable}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t.nav.openMenuAria}
              aria-expanded={mobileOpen}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF6A]/35 text-[#F5F0E7] hover:border-[#D4AF6A] hover:text-[#D4AF6A] xl:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#14251D] text-[#F5F0E7] xl:hidden"
        >
          <div className="flex h-16 items-center justify-between border-b border-[#D4AF6A]/25 px-4 sm:px-6 shrink-0">
            <span className="font-serif text-xl font-semibold tracking-wider text-[#F5F0E7]">
              {t.brandName}
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={t.nav.closeMenuAria}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF6A]/35 text-[#F5F0E7] hover:border-[#D4AF6A] hover:text-[#D4AF6A]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-center gap-4 px-6 py-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="font-serif text-2xl sm:text-3xl text-[#F5F0E7] py-1 transition-colors hover:text-[#D4AF6A]"
              >
                {link.label}
              </a>
            ))}

            <div className="mt-4 pt-6 border-t border-[#D4AF6A]/25 flex flex-col gap-4">
              <a
                href="#reserve"
                onClick={() => handleLinkClick('#reserve')}
                className="btn btn-primary w-full"
              >
                {t.nav.reserveYourTable}
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
