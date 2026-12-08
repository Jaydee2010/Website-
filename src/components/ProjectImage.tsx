import React, { useState } from 'react';
import { ImageAsset } from '../data/images';

interface ProjectImageProps {
  asset: ImageAsset;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  style?: React.CSSProperties;
}

export const ProjectImage: React.FC<ProjectImageProps> = ({
  asset,
  className = '',
  imgClassName = '',
  priority = false,
  style,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={asset.alt}
        className={`relative flex flex-col items-center justify-center bg-[#12332B] text-[#DDD5C6] border border-[#DDD5C6]/40 p-6 text-center ${className}`}
      >
        <div
          aria-hidden="true"
          className="w-16 h-12 border border-[#D4AE68]/60 mb-3 relative"
        >
          <div className="absolute inset-2 border border-[#DDD5C6]/35" />
          <div className="absolute left-0 top-1/2 w-full h-px bg-[#D4AE68]/40" />
        </div>
        <span className="eyebrow-label text-[#D4AE68]">
          [REPLACE WITH PROJECT PHOTO]
        </span>
        <span className="mt-1.5 text-xs text-[#DDD5C6]/80 max-w-xs line-clamp-2">
          {asset.alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={asset.src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{
        objectPosition: asset.objectPosition,
        ...style,
      }}
      className={`abuja-grade block w-full h-full object-cover ${imgClassName}`}
    />
  );
};
