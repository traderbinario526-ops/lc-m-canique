import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({ src, alt, className = '', fallbackTitle }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#18181B] via-[#111113] to-[#0A0A0A] border border-white/10 text-zinc-400 p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-lg bg-[#E10600]/15 border border-[#E10600]/30 flex items-center justify-center mb-3 text-[#E10600]">
          <Wrench className="w-6 h-6" />
        </div>
        <span className="font-display text-lg font-bold tracking-wide text-white">
          {fallbackTitle || 'LC MÉCANIQUE'}
        </span>
        <span className="text-xs text-zinc-500 mt-1">Atelier Automobile Multi-Marques</span>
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
