"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Lightbox } from "./lightbox";
import { galleryCategoryLabels } from "@/data/gallery";
import type { PropertyImage } from "@/data/types";

export function GalleryGrid({ images }: { images: PropertyImage[] }) {
  const [category, setCategory] = useState<string>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    const set = new Set(images.map((img) => img.category));
    return ["all", ...Array.from(set)];
  }, [images]);

  const filtered = useMemo(
    () => (category === "all" ? images : images.filter((img) => img.category === category)),
    [images, category]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery by category">
        {categories.map((cat) => (
          <button
            key={cat}
            role="tab"
            aria-selected={category === cat}
            onClick={() => setCategory(cat)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors min-h-11",
              category === cat
                ? "border-brand bg-brand text-white"
                : "border-border bg-surface text-foreground hover:border-brand"
            )}
          >
            {cat === "all" ? "All" : galleryCategoryLabels[cat] ?? cat}
          </button>
        ))}
      </div>

      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {filtered.map((image) => {
          const globalIndex = images.indexOf(image);
          return (
            <button
              key={image.src}
              type="button"
              onClick={() => setActiveIndex(globalIndex)}
              className="block w-full overflow-hidden rounded-2xl shadow-card break-inside-avoid"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </button>
          );
        })}
      </div>

      {activeIndex !== null && (
        <Lightbox images={images} index={activeIndex} onClose={() => setActiveIndex(null)} onNavigate={setActiveIndex} />
      )}
    </div>
  );
}
