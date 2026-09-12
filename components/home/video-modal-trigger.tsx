"use client";

import { useEffect, useState } from "react";
import { Play, X } from "lucide-react";

/**
 * Set NEXT_PUBLIC_PROPERTY_VIDEO_URL once a walkthrough video exists.
 * Until then the play button opens an honest "coming soon" state rather
 * than pretending a video is available.
 */
const videoUrl = process.env.NEXT_PUBLIC_PROPERTY_VIDEO_URL;

export function VideoModalTrigger() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-brand-dark shadow-soft transition-transform hover:scale-110"
        aria-label="Play property video"
      >
        <Play className="h-6 w-6 ml-0.5" fill="currentColor" aria-hidden />
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Timcy Lodge video"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-black shadow-soft"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close video"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
            {videoUrl ? (
              <video controls autoPlay className="aspect-video w-full">
                <source src={videoUrl} />
              </video>
            ) : (
              <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 bg-surface-soft px-6 text-center">
                <p className="font-display text-xl text-foreground">Video coming soon</p>
                <p className="max-w-sm text-sm text-muted">
                  We&apos;re putting together a walkthrough of Timcy Lodge. In the meantime, browse our{" "}
                  <a href="/gallery" className="underline text-brand-dark">
                    photo gallery
                  </a>
                  .
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
