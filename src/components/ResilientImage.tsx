import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'SONALUME',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE7DC] via-[#F7F2EA] to-[#E5D5C1] text-[#6F5D4F] p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-full bg-[#C67A28]/15 flex items-center justify-center mb-3">
          <Sparkles className="w-5 h-5 text-[#C67A28]" aria-hidden="true" />
        </div>
        <span className="font-display text-sm font-medium text-[#261D17]">{fallbackLabel}</span>
        <span className="text-xs text-[#6F5D4F] mt-1 max-w-[22ch]">Image unavailable — check URL in siteConfig</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
