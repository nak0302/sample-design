import React, { useState } from 'react';
import { Package } from 'lucide-react';

interface MediaFrameProps {
  src: string | null;
  alt: string;
  className?: string;
  isSampleKit?: boolean;
  priority?: boolean;
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  className = '',
  isSampleKit = false,
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (isSampleKit) {
    return (
      <div
        className={`relative w-full h-full bg-[#ECEAE4] flex flex-col justify-between p-6 select-none overflow-hidden ${className}`}
        aria-label={alt}
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-[#6B6963] tracking-wider">
          <span>SPECIMEN SET · 04</span>
          <span>SCALE 1:1</span>
        </div>

        {/* Tactile Physical Swatch Composition */}
        <div className="grid grid-cols-4 gap-3 my-auto py-3">
          <div className="flex flex-col gap-2">
            <div className="aspect-[3/4] bg-[#C9B393] border border-black/10 shadow-xs" />
            <span className="text-[10px] font-mono text-[#52504B] truncate">OAK.01</span>
          </div>
          <div className="flex flex-col gap-2">
            <div className="aspect-[3/4] bg-[#DDD5C7] border border-black/10 shadow-xs" />
            <span className="text-[10px] font-mono text-[#52504B] truncate">TRV.02</span>
          </div>
          <div className="flex flex-col gap-2">
            <div
              className="aspect-[3/4] border border-black/10 shadow-xs"
              style={{
                background: 'linear-gradient(135deg, #C7B07B 0%, #9E834E 50%, #DFCA97 100%)',
              }}
            />
            <span className="text-[10px] font-mono text-[#52504B] truncate">BRS.03</span>
          </div>
          <div className="flex flex-col gap-2">
            <div className="aspect-[3/4] bg-[#F6F4EF] border border-black/10 shadow-xs" />
            <span className="text-[10px] font-mono text-[#52504B] truncate">BCL.04</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#DCD9D0] pt-2.5 text-[11px] text-[#52504B]">
          <span>실물 마감재 4종 세트</span>
          <span className="font-mono">240 × 180 mm</span>
        </div>
      </div>
    );
  }

  if (!src || hasError) {
    return (
      <div
        className={`w-full h-full bg-[#ECEAE4] flex flex-col items-center justify-center gap-2.5 p-6 text-center ${className}`}
      >
        <Package className="w-6 h-6 text-[#737069]" strokeWidth={1.5} />
        <span className="text-xs font-medium text-[#52504B] max-w-[20ch]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover object-center ${className}`}
    />
  );
};
