import { useState } from 'react';
import { Calendar, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { ReservationFormData } from '../types/restaurant';
import { useLanguage } from '../context/LanguageContext';

const INITIAL_FORM: ReservationFormData = {
  customerName: '',
  phone: '',
  date: '',
  time: '07:30 PM',
  guests: '4',
  specialRequests: '',
};

export function ReservationForm() {
  const { t } = useLanguage();
  const [form, setForm] = useState<ReservationFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ReservationFormData, string>>>({});
  const [submittedRequest, setSubmittedRequest] = useState<ReservationFormData | null>(null);

  const todayIso = new Date().toISOString().split('T')[0] ?? '';

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ReservationFormData, string>> = {};

    if (form.customerName.trim().length < 2) {
      nextErrors.customerName = t.reservation.errors.name;
    }

    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = t.reservation.errors.phone;
    }

    if (!form.date) {
      nextErrors.date = t.reservation.errors.dateMissing;
    } else if (form.date < todayIso) {
      nextErrors.date = t.reservation.errors.datePast;
    }

    const guestCount = Number(form.guests);
    if (!Number.isFinite(guestCount) || guestCount < 1 || guestCount > 30) {
      nextErrors.guests = t.reservation.errors.guests;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsAppUrl = (data: ReservationFormData) => {
    const lines = [
      `Namaskaram ${SITE_CONFIG.brandName}, I would like to request a table reservation:`,
      `Name: ${data.customerName || 'Guest'}`,
      `Phone: ${data.phone || 'Not provided'}`,
      `Date: ${data.date || 'To be decided'}`,
      `Time: ${data.time}`,
      `Guests: ${data.guests}`,
      data.specialRequests ? `Special Requests: ${data.specialRequests}` : '',
    ].filter(Boolean);

    return `https://wa.me/${SITE_CONFIG.contact.whatsappNumberE164}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedRequest({ ...form });
  };

  return (
    <div className="border border-[#D4AF6A]/30 bg-[#14251D]/50 p-6 sm:p-10">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="res-name" className="block text-xs font-semibold tracking-wider uppercase text-[#D4AF6A]">
              {t.reservation.nameLabel}
            </label>
            <input
              id="res-name"
              type="text"
              value={form.customerName}
              onChange={(e) => {
                setForm((f) => ({ ...f, customerName: e.target.value }));
                if (errors.customerName) setErrors((err) => ({ ...err, customerName: undefined }));
              }}
              placeholder={t.reservation.namePlaceholder}
              className="mt-2 min-h-[48px] w-full border border-[#D4AF6A]/35 bg-[#151715]/85 px-4 text-base text-[#F5F0E7] placeholder:text-[#F5F0E7]/70 focus:border-[#D4AF6A] focus:outline-none"
            />
            {errors.customerName && (
              <p className="mt-1.5 text-xs text-red-300">{errors.customerName}</p>
            )}
          </div>

          <div>
            <label htmlFor="res-phone" className="block text-xs font-semibold tracking-wider uppercase text-[#D4AF6A]">
              {t.reservation.phoneLabel}
            </label>
            <input
              id="res-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => {
                setForm((f) => ({ ...f, phone: e.target.value }));
                if (errors.phone) setErrors((err) => ({ ...err, phone: undefined }));
              }}
              placeholder={t.reservation.phonePlaceholder}
              className="mt-2 min-h-[48px] w-full border border-[#D4AF6A]/35 bg-[#151715]/85 px-4 text-base text-[#F5F0E7] tabular-nums placeholder:text-[#F5F0E7]/70 focus:border-[#D4AF6A] focus:outline-none"
            />
            {errors.phone && (
              <p className="mt-1.5 text-xs text-red-300">{errors.phone}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <label htmlFor="res-date" className="block text-xs font-semibold tracking-wider uppercase text-[#D4AF6A]">
              {t.reservation.dateLabel}
            </label>
            <input
              id="res-date"
              type="date"
              min={todayIso}
              value={form.date}
              onChange={(e) => {
                setForm((f) => ({ ...f, date: e.target.value }));
                if (errors.date) setErrors((err) => ({ ...err, date: undefined }));
              }}
              className="mt-2 min-h-[48px] w-full border border-[#D4AF6A]/35 bg-[#151715]/85 px-4 text-base text-[#F5F0E7] tabular-nums focus:border-[#D4AF6A] focus:outline-none"
            />
            {errors.date && (
              <p className="mt-1.5 text-xs text-red-300">{errors.date}</p>
            )}
          </div>

          <div>
            <label htmlFor="res-time" className="block text-xs font-semibold tracking-wider uppercase text-[#D4AF6A]">
              {t.reservation.timeLabel}
            </label>
            <select
              id="res-time"
              value={form.time}
              onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
              className="mt-2 min-h-[48px] w-full border border-[#D4AF6A]/35 bg-[#151715]/85 px-3.5 text-base text-[#F5F0E7] focus:border-[#D4AF6A] focus:outline-none"
            >
              {t.reservation.timeSlots.map((slot) => (
                <option key={slot.value} value={slot.value}>
                  {slot.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="res-guests" className="block text-xs font-semibold tracking-wider uppercase text-[#D4AF6A]">
              {t.reservation.guestsLabel}
            </label>
            <input
              id="res-guests"
              type="number"
              min={1}
              max={30}
              value={form.guests}
              onChange={(e) => {
                setForm((f) => ({ ...f, guests: e.target.value }));
                if (errors.guests) setErrors((err) => ({ ...err, guests: undefined }));
              }}
              className="mt-2 min-h-[48px] w-full border border-[#D4AF6A]/35 bg-[#151715]/85 px-4 text-base text-[#F5F0E7] tabular-nums focus:border-[#D4AF6A] focus:outline-none"
            />
            {errors.guests && (
              <p className="mt-1.5 text-xs text-red-300">{errors.guests}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="res-notes" className="block text-xs font-semibold tracking-wider uppercase text-[#D4AF6A]">
            {t.reservation.notesLabel}
          </label>
          <textarea
            id="res-notes"
            rows={3}
            value={form.specialRequests}
            onChange={(e) => setForm((f) => ({ ...f, specialRequests: e.target.value }))}
            placeholder={t.reservation.notesPlaceholder}
            className="mt-2 w-full border border-[#D4AF6A]/35 bg-[#151715]/85 p-4 text-base text-[#F5F0E7] placeholder:text-[#F5F0E7]/70 focus:border-[#D4AF6A] focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
          <button
            type="submit"
            className="btn btn-primary flex-1 text-xs"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>{t.reservation.submitBtn}</span>
          </button>

          <a
            href={buildWhatsAppUrl(form)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline text-xs"
          >
            <MessageCircle className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />
            <span>{t.reservation.whatsappBtn}</span>
          </a>

          <a
            href={SITE_CONFIG.contact.reservationPhoneHref}
            className="btn btn-outline text-xs"
          >
            <Phone className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />
            <span>{t.reservation.callBtn}</span>
          </a>
        </div>
      </form>

      {submittedRequest && (
        <div
          role="status"
          className="mt-6 border border-[#D4AF6A]/55 bg-[#151715]/90 p-5 text-base text-[#F5F0E7]"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
            <div>
              <p className="font-serif text-xl text-[#D4AF6A]">
                {t.reservation.submittedTitle}
              </p>
              <p className="mt-2 text-base leading-[1.6] text-[#F5F0E7]/90">
                {t.reservation.submittedSummaryPrefix} {submittedRequest.customerName}{' '}
                {t.reservation.submittedSummaryOn}{' '}
                <span className="tabular-nums">{submittedRequest.guests}</span>{' '}
                {t.reservation.submittedSummaryGuests}{' '}
                <span className="tabular-nums">{submittedRequest.date}</span>{' '}
                {t.reservation.submittedSummaryAt}{' '}
                <span className="tabular-nums">{submittedRequest.time}</span>.{' '}
                {t.reservation.submittedSummarySuffix}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(submittedRequest)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary text-xs"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.reservation.sendWhatsappBtn}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRequest(null);
                    setForm(INITIAL_FORM);
                  }}
                  className="btn btn-outline text-xs"
                >
                  {t.reservation.newRequestBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
