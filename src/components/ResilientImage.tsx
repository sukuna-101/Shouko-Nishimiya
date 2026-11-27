import React, { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'eager',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FCEEF3] via-[#EAE1F5]/50 to-[#DCECF7]/60 dark:from-[#2C2229] dark:via-[#272131] dark:to-[#1F2730] p-6 text-center text-[#51464C] dark:text-[#F5ECEF] ${className}`}
      >
        <Flower2 className="w-7 h-7 text-[#9D7888] dark:text-[#F8DCE7] mb-2" aria-hidden="true" />
        <p className="font-diary text-lg font-medium">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
