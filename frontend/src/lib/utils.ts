import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Normalizes user input for Google Maps into a valid iframe embed src URL.
 * Handles:
 * - Direct iframe tags (extracts src attribute)
 * - Already valid embed URLs (https://www.google.com/maps/embed?...)
 * - Fallback query search URLs
 */
export function normalizeMapEmbedUrl(rawUrl: string, addressFallback?: string): string {
  if (!rawUrl) {
    if (addressFallback) {
      return `https://www.google.com/maps?q=${encodeURIComponent(addressFallback)}&output=embed`;
    }
    return '';
  }

  const trimmed = rawUrl.trim();

  // If the user pasted an entire <iframe src="..."> tag
  const srcMatch = trimmed.match(/src=["']([^"']+)["']/i);
  if (srcMatch && srcMatch[1]) {
    return srcMatch[1];
  }

  // If it's already an embed URL
  if (trimmed.includes('/maps/embed') || trimmed.includes('output=embed')) {
    return trimmed;
  }

  // If the user pasted a shortened share link (maps.app.goo.gl or goo.gl/maps) or standard web map URL
  // Shortened URLs block iframe embedding with X-Frame-Options: SAMEORIGIN
  if (trimmed.includes('maps.app.goo.gl') || trimmed.includes('goo.gl/maps') || trimmed.includes('google.com/maps')) {
    if (addressFallback) {
      return `https://www.google.com/maps?q=${encodeURIComponent(addressFallback)}&output=embed`;
    }
  }

  // Default fallback to query parameter embed
  return `https://www.google.com/maps?q=${encodeURIComponent(trimmed)}&output=embed`;
}
