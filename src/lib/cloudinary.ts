const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

/**
 * Builds an optimized image URL.
 * Supports full https:// URLs (e.g., Unsplash), local /images/ paths,
 * and Cloudinary public IDs (f_auto, q_auto).
 */
export function getCloudinaryUrl(
  publicId: string | null | undefined,
  width = 800,
  height = 600
): string {
  if (!publicId) {
    return "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80";
  }

  if (publicId.startsWith("http://") || publicId.startsWith("https://")) {
    return publicId;
  }

  if (publicId.startsWith("/")) {
    return publicId;
  }

  if (!CLOUD_NAME || CLOUD_NAME === "your-cloud-name") {
    return "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80";
  }

  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto,c_fill,w_${width},h_${height}/${publicId}`;
}

export function getCloudinarySrcSet(
  publicId: string | null | undefined,
  aspectRatio = 4 / 3
): string | undefined {
  if (
    !publicId ||
    publicId.startsWith("/") ||
    publicId.startsWith("http") ||
    !CLOUD_NAME ||
    CLOUD_NAME === "your-cloud-name"
  ) {
    return undefined;
  }

  const widths = [400, 800, 1200];
  return widths
    .map((w) => `${getCloudinaryUrl(publicId, w, Math.round(w / aspectRatio))} ${w}w`)
    .join(", ");
}
