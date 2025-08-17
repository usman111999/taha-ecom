"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Package } from "lucide-react";
import { validateImageUrl } from "@/lib/image-utils";

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  quality?: number;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export default function ImageWithFallback({
  src,
  alt,
  width,
  height,
  className = "",
  priority = false,
  quality = 75,
  onClick,
  style,
}: ImageWithFallbackProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);
  const [isValidating, setIsValidating] = useState(true);

  useEffect(() => {
    if (src) {
      setIsValidating(true);
      validateImageUrl(src)
        .then((isValid) => {
          if (!isValid) {
            setHasError(true);
            setImgSrc("");
          }
        })
        .catch(() => {
          setHasError(true);
          setImgSrc("");
        })
        .finally(() => {
          setIsValidating(false);
        });
    } else {
      setIsValidating(false);
      setHasError(true);
    }
  }, [src]);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImgSrc("");
    }
  };

  const handleClick = () => {
    if (onClick && !hasError && !isValidating) {
      onClick();
    }
  };

  // Show loading state while validating
  if (isValidating) {
    return (
      <div
        className={`flex items-center justify-center bg-gray-100 dark:bg-gray-800 ${className}`}
        style={{ width, height, ...style }}
        onClick={handleClick}
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-400 mx-auto mb-2"></div>
          <p className="text-xs text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  // If we have an error, show a placeholder
  if (hasError || !imgSrc) {
    return (
      <div
        className={`flex items-center justify-center bg-gray-100 dark:bg-gray-800 ${className}`}
        style={{ width, height, ...style }}
        onClick={handleClick}
      >
        <div className="text-center">
          <Package className="w-8 h-8 text-gray-400 mx-auto mb-2" />
          <p className="text-xs text-gray-500">Image unavailable</p>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={imgSrc}
      alt={alt}
      width={width}
      height={height}
      className={className}
      priority={priority}
      quality={quality}
      onError={handleError}
      onLoad={() => setHasError(false)}
      onClick={onClick}
      style={style}
      unoptimized={src.startsWith("http")} // Don't optimize external images
    />
  );
}
