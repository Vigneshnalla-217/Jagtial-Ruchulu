import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface Custom404PageProps {
  onReturnHome: () => void;
}

export function Custom404Page({ onReturnHome }: Custom404PageProps) {
  const { t } = useLanguage();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#14251D] px-6 text-center text-[#F5F0E7]">
      <div className="max-w-lg border border-[#D4AF6A]/35 bg-[#151715]/75 p-10 sm:p-14">
        <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#D4AF6A]">
          {t.notFound.kicker}
        </p>
        <h1 className="mt-4 font-serif text-6xl font-normal text-[#F5F0E7] tabular-nums">
          404
        </h1>
        <p className="mt-4 text-base leading-[1.6] text-[#F5F0E7]/85">
          {t.notFound.body}
        </p>
        <button
          type="button"
          onClick={onReturnHome}
          className="btn btn-primary mt-8 text-xs"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.notFound.returnHome}</span>
        </button>
      </div>
    </main>
  );
}
