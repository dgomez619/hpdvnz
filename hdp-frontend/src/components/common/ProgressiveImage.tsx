import { useState } from 'react';

interface ProgressiveImageProps {
  src?: string;
  previewSrc?: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  loading?: 'eager' | 'lazy';
  fit?: 'contain' | 'cover';
  dark?: boolean;
  onClick?: () => void;
}

/**
 * Reserves image space, shows a shimmer or optional low-resolution preview,
 * then fades in the full asset once the browser has finished loading it.
 */
export const ProgressiveImage = ({
  src,
  previewSrc,
  alt,
  className = '',
  imageClassName = '',
  loading = 'lazy',
  fit = 'cover',
  dark = false,
  onClick,
}: ProgressiveImageProps) => {
  const [loadedSrc, setLoadedSrc] = useState<string>();
  const [failedSrc, setFailedSrc] = useState<string>();
  const isLoaded = Boolean(src && loadedSrc === src);
  const hasError = !src || failedSrc === src;

  const fitClass = fit === 'cover' ? 'object-cover' : 'object-contain';
  const isInteractive = Boolean(onClick);

  return (
    <div
      className={`relative overflow-hidden ${dark ? 'bg-black' : 'bg-slate-100'} ${isInteractive ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
    >
      {!dark && !isLoaded && !hasError && !previewSrc ? <div className="skeleton-shimmer absolute inset-0" aria-hidden="true" /> : null}

      {previewSrc ? (
        <img
          src={previewSrc}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full ${fitClass} transition-opacity duration-500 ${isLoaded ? 'opacity-0' : 'opacity-100'} ${imageClassName}`}
        />
      ) : null}

      {src && !hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onLoad={() => setLoadedSrc(src)}
          onError={() => setFailedSrc(src)}
          className={`absolute inset-0 h-full w-full ${fitClass} transition-opacity duration-500 motion-reduce:transition-none ${isLoaded ? 'opacity-100' : 'opacity-0'} ${imageClassName}`}
        />
      ) : null}

      {hasError ? (
        <div role="img" aria-label={alt} className={`absolute inset-0 flex items-center justify-center ${dark ? 'bg-black' : 'bg-slate-100'} px-4 text-center text-xs font-medium text-slate-400`}>
          Image unavailable
        </div>
      ) : null}
    </div>
  );
};
