import { Clock, Instagram, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export function ContactSection() {
  const { t } = useLanguage();
  const { contact } = SITE_CONFIG;

  return (
    <section id="contact" className="bg-[#F5F0E7] text-[#151715] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#5C432D]">
              {t.contact.kicker}
            </p>
            <h2 className="mt-3 font-serif font-normal text-[#14251D]">
              {t.contact.heading}
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-[#151715]/85">
              {t.contact.intro}
            </p>

            <div className="mt-8 space-y-6 border-t border-[#5C432D]/25 pt-7 text-base">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#5C432D]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#5C432D]">
                    {t.contact.locationLabel}
                  </p>
                  <p className="mt-1 leading-[1.6] text-[#151715]">{t.contact.locationValue}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#5C432D]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#5C432D]">
                    {t.contact.deskLabel}
                  </p>
                  <a
                    href={contact.reservationPhoneHref}
                    className="mt-1 inline-block text-base font-semibold text-[#14251D] tabular-nums hover:text-[#5C432D]"
                  >
                    {contact.reservationPhoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-[#5C432D]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#5C432D]">
                    {t.contact.hoursLabel}
                  </p>
                  <p className="mt-1 leading-[1.6] text-[#151715]/85">{t.contact.hoursValue}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Instagram className="mt-1 h-5 w-5 shrink-0 text-[#5C432D]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#5C432D]">
                    {t.contact.instagramLabel}
                  </p>
                  <a
                    href={contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-base font-medium text-[#14251D] underline decoration-[#5C432D]/50 underline-offset-4 hover:text-[#5C432D]"
                  >
                    {contact.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={contact.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary text-xs"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>{t.contact.directionsBtn}</span>
              </a>

              <a
                href={`https://wa.me/${contact.whatsappNumberE164}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline text-xs"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.contact.whatsappBtn}</span>
              </a>
            </div>
          </div>

          {/* Google Maps Embed centered on Jagtial, Telangana */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-1 min-h-[360px] overflow-hidden border border-[#5C432D]/30 bg-[#14251D]/10">
              <iframe
                title={t.contact.mapTitle}
                src={contact.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[360px] w-full border-0"
              />
            </div>
            <p className="mt-3 text-xs font-medium text-[#5C432D]">
              {t.contact.mapNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
