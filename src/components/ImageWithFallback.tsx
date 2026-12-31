import React, { useState, useEffect, ImgHTMLAttributes } from 'react';
import { Users } from 'lucide-react';
import { getAlternativeImageUrls } from '../utils/imageUrl';

export interface ImageWithFallbackProps extends ImgHTMLAttributes<HTMLImageElement> {
  src?: string | null;
  fallbackSrc?: string;
  avatarInitials?: string;
  category?: string;
  alt?: string;
  className?: string;
}

export default function ImageWithFallback({
  src,
  fallbackSrc = '/assets/logo.png',
  avatarInitials,
  category,
  alt = '',
  className = '',
  ...props
}: ImageWithFallbackProps) {
  const [errorCount, setErrorCount] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // Reset error count whenever src or fallback changes
  useEffect(() => {
    setErrorCount(0);
    setIsLoaded(false);
  }, [src, fallbackSrc]);

  const candidateUrls = React.useMemo(() => {
    return getAlternativeImageUrls(src, fallbackSrc);
  }, [src, fallbackSrc]);

  const currentSrc = candidateUrls[errorCount] || null;

  const handleError = () => {
    setErrorCount(prev => prev + 1);
  };

  // If all image candidate attempts fail, render styled vector initials / badge
  if (errorCount >= candidateUrls.length || !currentSrc) {
    return (
      <div 
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#002855] via-slate-900 to-slate-950 text-white font-black select-none ${className}`}
        title={alt}
      >
        {avatarInitials ? (
          <span className="text-xl sm:text-2xl tracking-wider text-[#F7A81B]">
            {avatarInitials}
          </span>
        ) : (
          <div className="flex flex-col items-center justify-center p-2 text-center">
            <Users className="w-8 h-8 text-[#F7A81B] mb-1" />
            <span className="text-[10px] font-bold tracking-tight text-slate-300 line-clamp-1">
              {alt || 'Rotaract SNSCT'}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      onError={handleError}
      onLoad={() => setIsLoaded(true)}
      referrerPolicy="no-referrer"
      {...props}
    />
  );
}
