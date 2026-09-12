"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/gallery/lightbox";
import type { PropertyImage } from "@/data/types";

export function RoomGallery({ images, roomName }: { images: PropertyImage[]; roomName: string }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid gap-3 overflow-hidden rounded-[2rem] sm:h-[34rem] sm:grid-cols-6 sm:grid-rows-3 lg:h-[38rem]">
        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          className="relative aspect-[4/3] sm:col-span-3 sm:row-span-3 sm:aspect-auto"
        >
          <Image
            src={images[0].src}
            alt={images[0].alt}
            fill
            priority
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </button>
        {images.slice(1, 4).map((image, i) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActiveIndex(i + 1)}
            className="relative hidden sm:col-span-3 sm:block"
          >
            <Image src={image.src} alt={image.alt} fill sizes="25vw" className="object-cover" />
            {i === 2 && images.length > 4 && <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-foreground">View all {images.length} photos</span>}
          </button>
        ))}
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex gap-3 overflow-x-auto no-scrollbar sm:hidden">
          {images.map((image, i) => (
            <button key={image.src} type="button" onClick={() => setActiveIndex(i)} className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl">
              <Image src={image.src} alt={image.alt} fill sizes="112px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {activeIndex !== null && (
        <Lightbox images={images} index={activeIndex} onClose={() => setActiveIndex(null)} onNavigate={setActiveIndex} />
      )}
      <span className="sr-only">{roomName} photo gallery</span>
    </>
  );
}
