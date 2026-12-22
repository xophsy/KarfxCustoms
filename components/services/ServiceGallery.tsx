"use client";

import { type CSSProperties, useState } from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import ImageLightbox from "@/components/ImageLightbox";
import { useScrollReveal } from "@/components/services/ScrollReveal";
import { GalleryImage } from "@/lib/services-images";
import { cn } from "@/lib/utils";

type Props = {
  images: GalleryImage[];
  serviceName: string;
};

// The photos fade up 20 px over 0.5 s, 0.08 s apart, once the gallery is 60 px inside the screen (.scroll-reveal in
// globals.css). A tap opens the site's shared photo viewer, the same one as the portfolio.
const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

export default function ServiceGallery({ images }: Props) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [ref, shown] = useScrollReveal<HTMLDivElement>("-60px");

  if (!images || images.length === 0) return null;

  // Determine grid layout based on count
  const count = images.length;
  const gridClass =
    count === 1
      ? "grid-cols-1"
      : count === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : count === 3
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2";

  return (
    <>
      <div ref={ref} className={cn("grid gap-3 md:gap-4", gridClass)}>
        {images.map((img, i) => {
          // First image in a 4+ count grid spans full width on mobile
          const isFeature = count >= 4 && i === 0;
          // The width each photo is drawn at, so phones and desktops get files that match: the gallery column is
          // the page's max-w-3xl box (704 px from 768 px, full width with 20 px margins below), split as gridClass says.
          const sizes = count === 1 || isFeature
            ? "(max-width: 767px) 100vw, 704px"
            : count === 3
            ? "(max-width: 639px) 100vw, (max-width: 767px) 50vw, (max-width: 1023px) 344px, 224px"
            : "(max-width: 639px) 100vw, (max-width: 767px) 50vw, 344px";
          const delay = `${i * 0.08}s`;

          return (
            <button
              key={i}
              type="button"
              onClick={() => setLightboxIndex(i)}
              aria-label={`View photo: ${img.alt}`}
              data-shown={shown || undefined}
              style={{
                "--reveal-y": "20px",
                transition: `opacity 0.5s ${EASE} ${delay}, transform 0.5s ${EASE} ${delay}`,
              } as CSSProperties}
              className={cn(
                "scroll-reveal group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500",
                isFeature ? "sm:col-span-2" : ""
              )}
            >
              {/* Zoom icon overlay */}
              <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-gold-500 backdrop-blur-sm">
                  <ZoomIn size={18} />
                </div>
              </div>

              {/* Dark overlay on hover */}
              <div className="pointer-events-none absolute inset-0 z-[5] bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />

              {/* Image, zooming in slightly on hover */}
              <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.04]">
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes={sizes} />
              </div>
            </button>
          );
        })}
      </div>

      <ImageLightbox
        activeIndex={lightboxIndex}
        images={images}
        onClose={() => setLightboxIndex(null)}
        onChange={setLightboxIndex}
      />
    </>
  );
}
