// Image optimization utilities
export function compressBase64Image(
  base64String: string,
  maxWidth: number = 800
): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        resolve(base64String);
        return;
      }

      // Calculate new dimensions
      let { width, height } = img;
      if (width > maxWidth) {
        height = (height * maxWidth) / width;
        width = maxWidth;
      }

      canvas.width = width;
      canvas.height = height;

      // Draw and compress
      ctx.drawImage(img, 0, 0, width, height);

      // Compress with quality 0.8
      const compressedBase64 = canvas.toDataURL("image/jpeg", 0.8);
      resolve(compressedBase64);
    };

    img.onerror = () => {
      resolve(base64String); // Return original if compression fails
    };

    img.src = base64String;
  });
}

export function getImageSize(base64String: string): Promise<{
  width: number;
  height: number;
}> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.width, height: img.height });
    };
    img.onerror = () => {
      resolve({ width: 0, height: 0 });
    };
    img.src = base64String;
  });
}

export function validateImageFile(file: File): {
  valid: boolean;
  error?: string;
} {
  const maxSize = 5 * 1024 * 1024; // 5MB
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

  if (file.size > maxSize) {
    return { valid: false, error: "Image size must be less than 5MB" };
  }

  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: "Only JPEG, PNG, and WebP images are allowed",
    };
  }

  return { valid: true };
}

// New utility functions for production image handling
export function isExternalImage(url: string): boolean {
  if (!url) return false;
  try {
    const urlObj = new URL(url);
    return urlObj.hostname !== window.location.hostname;
  } catch {
    return false;
  }
}

export function getImageFallbackUrl(): string {
  // Return a default placeholder
  return "/placeholder-image.svg";
}

export function validateImageUrl(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    if (!url) {
      resolve(false);
      return;
    }

    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);

    // Set a timeout to avoid hanging
    const timeout = setTimeout(() => {
      resolve(false);
    }, 5000);

    img.onload = () => {
      clearTimeout(timeout);
      resolve(true);
    };

    img.onerror = () => {
      clearTimeout(timeout);
      resolve(false);
    };

    img.src = url;
  });
}

export function getOptimizedImageUrl(url: string): string {
  // For external images, return as-is since we can't optimize them
  if (isExternalImage(url)) {
    return url;
  }

  // For internal images, you could add optimization parameters here
  return url;
}
