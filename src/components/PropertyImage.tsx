import { getCloudinarySrcSet, getCloudinaryUrl } from "@/lib/cloudinary";
import { cn } from "@/lib/utils";

interface PropertyImageProps {
  publicId?: string | null;
  alt: string;
  width?: number;
  height?: number;
  sizes?: string;
  isLcp?: boolean;
  className?: string;
}

/**
 * Core Web Vitals-safe image component:
 * - Never lazy-loads the LCP element (uses fetchPriority="high" + decoding="sync")
 * - Uses native loading="lazy" + decoding="async" for below-the-fold images
 * - Always sets explicit width & height to prevent CLS
 */
export function PropertyImage({
  publicId,
  alt,
  width = 800,
  height = 600,
  sizes = "(max-width: 768px) 100vw, 50vw",
  isLcp = false,
  className,
}: PropertyImageProps) {
  const src = getCloudinaryUrl(publicId, width, height);
  const srcSet = getCloudinarySrcSet(publicId, width / height);

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      width={width}
      height={height}
      alt={alt}
      loading={isLcp ? "eager" : "lazy"}
      decoding={isLcp ? "sync" : "async"}
      fetchPriority={isLcp ? "high" : undefined}
      className={cn("block object-cover", className)}
    />
  );
}
