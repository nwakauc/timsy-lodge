"use client";

import { useEffect, useRef, useState } from "react";
import { User, Minus, Plus } from "lucide-react";

export function GuestsField({
  guests,
  onChange,
  max = 6,
}: {
  guests: number;
  onChange: (guests: number) => void;
  max?: number;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative flex-1 min-w-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-3 text-left"
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <User className="h-5 w-5 text-brand shrink-0" aria-hidden />
        <span className="min-w-0">
          <span className="block text-xs font-semibold text-foreground">Guests</span>
          <span className="block text-sm text-foreground truncate">
            {guests} {guests === 1 ? "Guest" : "Guests"}
          </span>
        </span>
      </button>

      {open && (
        <div
          className="absolute left-0 top-[calc(100%+0.75rem)] z-50 w-56 rounded-2xl border border-border bg-surface p-4 shadow-soft"
          role="dialog"
          aria-label="Select number of guests"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">Guests</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onChange(Math.max(1, guests - 1))}
                disabled={guests <= 1}
                aria-label="Decrease guests"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border disabled:opacity-40"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-4 text-center text-sm">{guests}</span>
              <button
                type="button"
                onClick={() => onChange(Math.min(max, guests + 1))}
                disabled={guests >= max}
                aria-label="Increase guests"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border disabled:opacity-40"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <p className="mt-2 text-xs text-muted">Max {max} guests for the selected accommodation.</p>
        </div>
      )}
    </div>
  );
}
