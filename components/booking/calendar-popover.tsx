"use client";

import { useEffect, useRef, useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import { CalendarDays } from "lucide-react";
import { formatDate, cn } from "@/lib/utils";

export function CalendarPopover({
  label,
  value,
  onChange,
  disabledBefore,
  unavailable,
  placeholder = "Add date",
}: {
  label: string;
  value: Date | undefined;
  onChange: (date: Date | undefined) => void;
  disabledBefore?: Date;
  unavailable?: { start: string; end: string }[];
  placeholder?: string;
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
        <CalendarDays className="h-5 w-5 text-brand shrink-0" aria-hidden />
        <span className="min-w-0">
          <span className="block text-xs font-semibold text-foreground">{label}</span>
          <span className={cn("block text-sm truncate", value ? "text-foreground" : "text-muted")}>
            {value ? formatDate(value) : placeholder}
          </span>
        </span>
      </button>

      {open && (
        <div
          className="absolute left-0 top-[calc(100%+0.75rem)] z-50 rounded-2xl border border-border bg-surface p-3 shadow-soft"
          role="dialog"
          aria-label={label}
          style={{
            // @ts-expect-error css custom properties
            "--rdp-accent-color": "var(--brand)",
            "--rdp-accent-background-color": "var(--brand-soft)",
            "--rdp-today-color": "var(--brand-dark)",
          }}
        >
          <DayPicker
            mode="single"
            selected={value}
            onSelect={(date) => {
              onChange(date);
              setOpen(false);
            }}
            disabled={(date) => {
              if (disabledBefore && date < disabledBefore) return true;
              const iso = date.toISOString().slice(0, 10);
              return unavailable?.some((period) => iso >= period.start && iso < period.end) ?? false;
            }}
            autoFocus
          />
        </div>
      )}
    </div>
  );
}
