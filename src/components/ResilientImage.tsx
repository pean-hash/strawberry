import { useState } from 'react';
import { Sprout } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = '草莓栽培實務圖鑑',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-slate-100 text-slate-500 border border-slate-200 p-6 text-center ${className}`}
      >
        <Sprout className="w-8 h-8 text-emerald-700 mb-2" strokeWidth={1.5} />
        <p className="text-sm font-medium text-slate-700">{fallbackTitle}</p>
        <p className="text-xs text-slate-500 mt-1">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
