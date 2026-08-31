import React, { useState, useEffect } from "react";
import NextImage, { ImageProps as NextImageProps } from "next/image";

interface ImageProps extends Omit<NextImageProps, "onLoad" | "onError"> {
  fallbackSrc?: string;
  containerClassName?: string;
}

export const Image: React.FC<ImageProps> = ({
  src,
  alt,
  fallbackSrc = "/images/fallback.jpg",
  containerClassName = "",
  className = "",
  width,
  height,
  fill,
  ...props
}) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setImgSrc(src);
    setIsLoading(true);
    setHasError(false);
  }, [src]);

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    if (imgSrc !== fallbackSrc) {
      setImgSrc(fallbackSrc);
    } else {
      setHasError(true);
      setIsLoading(false);
    }
  };

  return (
    <div
      className={`relative overflow-hidden bg-slate-100 ${
        fill ? "w-full h-full" : ""
      } ${containerClassName} ${isLoading ? "animate-pulse" : ""}`}
    >
      <NextImage
        src={imgSrc}
        alt={alt || "Pangasinan heritage image"}
        width={width}
        height={height}
        fill={fill}
        className={`transition-all duration-300 ${isLoading ? "scale-105 opacity-0 blur-sm" : "scale-100 opacity-100 blur-0"
          } ${className}`}
        onLoad={handleLoad}
        onError={handleError}
        {...props}
      />
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-200">
          <span className="sr-only">Loading image...</span>
        </div>
      )}
      {hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-100 p-2 text-center">
          <svg
            className="h-8 w-8 text-slate-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span className="mt-2 text-xs text-slate-400 font-semibold">Image unavailable</span>
        </div>
      )}
    </div>
  );
};

Image.displayName = "Image";
