import { useState } from "react";
import { IoImageOutline } from "react-icons/io5";
import { cn } from "@/lib/utils";

interface Props {
  src: string;
  alt: string;
  className?: string;
}

// Shows a grey shimmer while the photo downloads, then fades it in.
// Product photos come from other websites and some links are dead,
// so show a placeholder icon when one fails to load.
function ProductImage({ src, alt, className }: Props) {
  // Remember which src loaded or failed, so a new src starts fresh.
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return (
      <span
        role="img"
        aria-label={alt}
        className={cn(
          "flex items-center justify-center bg-gray-100 text-gray-400",
          className
        )}
      >
        <IoImageOutline className="text-2xl" />
      </span>
    );
  }

  const loaded = loadedSrc === src;

  return (
    <span className={cn("relative block overflow-hidden", className)}>
      {!loaded && (
        <span className="absolute inset-0 animate-pulse bg-gray-100" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={cn(
          "relative h-full w-full object-contain transition-opacity duration-300",
          loaded ? "opacity-100" : "opacity-0"
        )}
        onLoad={() => setLoadedSrc(src)}
        onError={() => setFailedSrc(src)}
      />
    </span>
  );
}

export default ProductImage;
