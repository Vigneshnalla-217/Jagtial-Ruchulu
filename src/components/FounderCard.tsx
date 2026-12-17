import { motion, useReducedMotion } from 'framer-motion';
import { Instagram, Mail, Phone } from 'lucide-react';
import { FounderProfile } from '../types/restaurant';
import { fadeUpVariants } from '../animations/motion';
import { useLanguage } from '../context/LanguageContext';

interface FounderCardProps {
  founder: FounderProfile;
}

export function FounderCard({ founder }: FounderCardProps) {
  const { lang, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const indexLabel = lang === 'te' ? founder.indexTe : founder.index;
  const nameLabel = lang === 'te' ? founder.nameTe : founder.name;
  const positionLabel = lang === 'te' ? founder.positionTe : founder.position;
  const bioLabel = lang === 'te' ? founder.bioTe : founder.bio;

  return (
    <motion.article
      initial={prefersReducedMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUpVariants}
      className="flex flex-col border border-[#D4AF6A]/30 bg-[#151715]/65"
    >
      <div className="p-5 sm:p-6 pb-0">
        <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#D4AF6A]/40 bg-white">
          <img
            src={founder.photo}
            alt={founder.photoAlt}
            width={founder.photoWidth}
            height={founder.photoHeight}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs tracking-[0.16em] uppercase text-[#D4AF6A]">
            <span>{indexLabel}</span>
            <span>{positionLabel}</span>
          </div>

          <h3 className="mt-2 font-serif text-3xl font-normal text-[#F5F0E7]">
            {nameLabel}
          </h3>

          <p className="mt-3 text-base leading-[1.6] text-[#F5F0E7]/85">
            {bioLabel}
          </p>
        </div>

        {(founder.instagramUrl || founder.phone || founder.email) && (
          <div className="mt-6 space-y-3 border-t border-[#D4AF6A]/25 pt-5 text-sm text-[#F5F0E7]/90">
            {founder.instagramUrl && (
              <a
                href={founder.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center gap-2.5 transition-colors hover:text-[#D4AF6A]"
              >
                <Instagram className="h-4 w-4 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                <span>{t.founders.instagramLabel} · {founder.instagramHandle ?? founder.instagramUrl}</span>
              </a>
            )}

            {founder.phone && (
              <a
                href={`tel:${founder.phone.replace(/\s+/g, '')}`}
                className="flex min-h-[44px] items-center gap-2.5 tabular-nums transition-colors hover:text-[#D4AF6A]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                <span>{founder.phone}</span>
              </a>
            )}

            {founder.email && (
              <a
                href={`mailto:${founder.email}`}
                className="flex min-h-[44px] items-center gap-2.5 break-all transition-colors hover:text-[#D4AF6A]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#D4AF6A]" aria-hidden="true" />
                <span>{founder.email}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}
