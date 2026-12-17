import { ReservationForm } from '../components/ReservationForm';
import { SITE_CONFIG } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export function ReservationSection() {
  const { t } = useLanguage();

  return (
    <section id="reserve" className="bg-[#151715] text-[#F5F0E7] py-20 sm:py-28 border-t border-[#D4AF6A]/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF6A]">
              {t.reservation.kicker}
            </p>
            <h2 className="mt-3 font-serif font-normal text-[#F5F0E7]">
              {t.reservation.heading}
            </h2>
            <p className="mt-5 text-base leading-[1.6] text-[#F5F0E7]/85">
              {t.reservation.intro}
            </p>

            <div className="mt-8 space-y-5 border-t border-[#D4AF6A]/25 pt-6 text-base text-[#F5F0E7]/85">
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#D4AF6A]">
                  {t.reservation.deskLabel}
                </p>
                <p className="mt-1 tabular-nums text-lg text-[#F5F0E7]">
                  {SITE_CONFIG.contact.reservationPhoneDisplay}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#D4AF6A]">
                  {t.reservation.timingsLabel}
                </p>
                <p className="mt-1 text-base leading-[1.6] text-[#F5F0E7]/85">
                  {t.reservation.timingsValue}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ReservationForm />
          </div>
        </div>
      </div>
    </section>
  );
}
