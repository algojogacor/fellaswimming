import { cn } from "@/lib/utils";

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  /** eager load for above-the-fold hero images */
  priority?: boolean;
  sizes?: string;
}

/**
 * Lightweight lazy-loading image using a native img tag.
 * Avoids next/image remote-pattern config and reliably renders external URLs.
 */
export function OptimizedImage({
  src,
  alt,
  className,
  priority = false,
}: OptimizedImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={cn("h-full w-full object-cover", className)}
      draggable={false}
    />
  );
}
