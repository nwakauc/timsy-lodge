"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Lightbox } from "./lightbox";
import type { PropertyImage } from "@/data/types";

export function GalleryStrip({ images }: { images: PropertyImage[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const preview = images.slice(0, 6);

  return (
    <section className="py-14 sm:py-20">
      <Container className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm font-semibold tracking-wide text-brand-dark mb-1">Explore Timcy Lodge</p>
          <h2 className="font-display text-2xl sm:text-3xl text-foreground">A closer look</h2>
        </div>
        <Button href="/gallery" variant="ghost" className="hidden sm:inline-flex shrink-0">
          View full gallery
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Button>
      </Container>

      <div className="flex gap-4 overflow-x-auto no-scrollbar px-5 sm:px-8 pb-2">
        {preview.map((image, i) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActiveIndex(i)}
            className="relative h-56 w-72 shrink-0 overflow-hidden rounded-2xl shadow-card sm:h-64 sm:w-80"
          >
            <Image src={image.src} alt={image.alt} fill sizes="320px" className="object-cover transition-transform duration-500 hover:scale-105" />
          </button>
        ))}
        <a
          href="/gallery"
          className="flex h-56 w-40 shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-surface-soft text-sm font-medium text-brand-dark sm:h-64"
        >
          View full gallery
          <ArrowRight className="h-4 w-4" aria-hidden />
        </a>
      </div>

      {activeIndex !== null && (
        <Lightbox images={preview} index={activeIndex} onClose={() => setActiveIndex(null)} onNavigate={setActiveIndex} />
      )}
    </section>
  );
}
