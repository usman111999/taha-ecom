"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Package } from "lucide-react";

// Simple in-memory cache for image loading states
const imageCache = new Map<string, { loaded: boolean; error: boolean }>();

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
  const [isLoading, setIsLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const maxRetries = 2;

  useEffect(() => {
    if (!src) {
      setIsLoading(false);
      setHasError(true);
      return;
    }

    // Check cache first
    const cached = imageCache.get(src);
    if (cached) {
      if (cached.loaded) {
        setImgSrc(src);
        setHasError(false);
        setIsLoading(false);
        return;
      } else if (cached.error) {
        setHasError(true);
        setIsLoading(false);
        return;
      }
    }

    // Reset state when src changes
    setImgSrc(src);
    setHasError(false);
    setIsLoading(true);
    setRetryCount(0);

    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Set a timeout for loading state (shorter for better UX)
    timeoutRef.current = setTimeout(() => {
      if (isLoading) {
        setIsLoading(false);
      }
    }, 2000); // Show loading for max 2 seconds

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [src, isLoading]);

  const handleError = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    if (retryCount < maxRetries) {
      // Retry with a slight delay
      setTimeout(() => {
        setRetryCount((prev) => prev + 1);
        setHasError(false);
        setIsLoading(true);
      }, 1000);
    } else {
      setHasError(true);
      setIsLoading(false);
      // Cache the error state
      imageCache.set(src, { loaded: false, error: true });
    }
  };

  const handleLoad = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setHasError(false);
    setIsLoading(false);
    // Cache the success state
    imageCache.set(src, { loaded: true, error: false });
  };

  const handleClick = () => {
    if (onClick && !hasError && !isLoading) {
      onClick();
    }
  };

  // Show loading state
  if (isLoading) {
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
      onLoad={handleLoad}
      onClick={onClick}
      style={style}
      unoptimized={src.startsWith("http")} // Don't optimize external images
    />
  );
}
