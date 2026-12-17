import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string | null;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  containerClassName?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function ImageWithFallback({
  src,
  alt,
  width,
  height,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative overflow-hidden bg-[#14251D]/50',
  loading = 'lazy',
  fetchPriority = 'auto',
  fallbackTitle,
  fallbackSubtitle,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={containerClassName}>
      {src && !hasError ? (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding={loading === 'eager' ? 'sync' : 'async'}
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={className}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-[#14251D] to-[#151715] p-6 text-center">
          <Utensils className="h-6 w-6 text-[#D4AF6A]" aria-hidden="true" />
          {fallbackTitle && (
            <span className="font-serif text-xl text-[#F5F0E7]">{fallbackTitle}</span>
          )}
          {fallbackSubtitle && (
            <span className="text-xs tracking-wider uppercase text-[#D4AF6A]">
              {fallbackSubtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
