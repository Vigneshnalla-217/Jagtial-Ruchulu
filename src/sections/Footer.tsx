import { SITE_CONFIG } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const links = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.story, href: '#story' },
    { label: t.nav.menu, href: '#menu' },
    { label: t.nav.experiences, href: '#experiences' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.founders, href: '#founders' },
    { label: t.nav.contact, href: '#contact' },
    { label: t.nav.reserveTable, href: '#reserve' },
  ];

  return (
    <footer className="bg-[#151715] text-[#F5F0E7] border-t border-[#D4AF6A]/25">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-24 md:pb-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-semibold tracking-wider text-[#F5F0E7]">
              {t.brandName}
            </p>
            <p className="mt-2 text-xs tracking-[0.18em] uppercase text-[#D4AF6A]">
              {t.brandSubtitle} · {t.cityRegion}
            </p>
            <p className="mt-4 max-w-sm text-base leading-[1.6] text-[#F5F0E7]/85">
              “{t.tagline}”
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF6A]">
              {t.footer.explore}
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-base text-[#F5F0E7]/85">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[40px] items-center transition-colors hover:text-[#D4AF6A]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF6A]">
              {t.footer.desk}
            </p>
            <a
              href={SITE_CONFIG.contact.reservationPhoneHref}
              className="mt-4 inline-block text-base font-medium text-[#F5F0E7] tabular-nums hover:text-[#D4AF6A]"
            >
              {SITE_CONFIG.contact.reservationPhoneDisplay}
            </a>
            <p className="mt-2 text-base leading-[1.6] text-[#F5F0E7]/80">
              {t.footer.note}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#D4AF6A]/20 pt-6 text-xs text-[#F5F0E7]/75 sm:flex-row sm:items-center">
          <p>
            © {year} {t.footer.copyright}
          </p>
          <p>{t.cityRegion}</p>
        </div>
      </div>
    </footer>
  );
}
