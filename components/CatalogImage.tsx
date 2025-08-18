"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Package } from "lucide-react";

// Global cache for catalog images
const catalogImageCache = new Map<
  string,
  { loaded: boolean; error: boolean; timestamp: number }
>();

// Clean up old cache entries (older than 5 minutes)
const cleanupCache = () => {
  const now = Date.now();
  const fiveMinutes = 5 * 60 * 1000;

  for (const [key, value] of catalogImageCache.entries()) {
    if (now - value.timestamp > fiveMinutes) {
      catalogImageCache.delete(key);
    }
  }
};

// Run cleanup every minute
setInterval(cleanupCache, 60 * 1000);

interface CatalogImageProps {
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

export default function CatalogImage({
  src,
  alt,
  width,
  height,
  className = "",
  priority = false,
  quality = 75,
  onClick,
  style,
}: CatalogImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const mountedRef = useRef(true);
  const maxRetries = 1; // Fewer retries for catalog images

  useEffect(() => {
    mountedRef.current = true;

    if (!src) {
      setIsLoading(false);
      setHasError(true);
      return;
    }

    // Check cache first
    const cached = catalogImageCache.get(src);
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

    // Shorter timeout for catalog images (better UX)
    timeoutRef.current = setTimeout(() => {
      if (mountedRef.current && isLoading) {
        setIsLoading(false);
      }
    }, 1500); // Show loading for max 1.5 seconds

    return () => {
      mountedRef.current = false;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [src, isLoading]);

  const handleError = () => {
    if (!mountedRef.current) return;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    if (retryCount < maxRetries) {
      // Quick retry for catalog images
      setTimeout(() => {
        if (mountedRef.current) {
          setRetryCount((prev) => prev + 1);
          setHasError(false);
          setIsLoading(true);
        }
      }, 500);
    } else {
      setHasError(true);
      setIsLoading(false);
      // Cache the error state
      catalogImageCache.set(src, {
        loaded: false,
        error: true,
        timestamp: Date.now(),
      });
    }
  };

  const handleLoad = () => {
    if (!mountedRef.current) return;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setHasError(false);
    setIsLoading(false);
    // Cache the success state
    catalogImageCache.set(src, {
      loaded: true,
      error: false,
      timestamp: Date.now(),
    });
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
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-400 mx-auto mb-1"></div>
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
          <Package className="w-6 h-6 text-gray-400 mx-auto mb-1" />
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
