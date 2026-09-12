"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, CalendarDays } from "lucide-react";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { navLinks } from "@/data/property";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header className={cn("sticky top-0 z-50", isHome ? "home-header" : "bg-background/90 backdrop-blur border-b border-border")}>
      <Container className={cn("flex h-20 items-center justify-between", isHome && "home-header__inner")}>
        <Logo />

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-sm font-medium text-foreground/80 hover:text-foreground transition-colors",
                  active && "text-foreground"
                )}
              >
                {link.label}
                {active && <span className="absolute -bottom-2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-brand" />}
              </Link>
            );
          })}
        </nav>

        <div className={cn("hidden lg:flex items-center gap-3", isHome && "home-header__actions")}>
          <Button href="/events" variant="secondary" size="md">
            Host an Event
          </Button>
          <Button href="/book" variant="secondary" size="md">
            Book Now
            <CalendarDays className="h-4 w-4 text-brand" aria-hidden />
          </Button>
        </div>

        <button
          type="button"
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-border"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <Container className="py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-foreground hover:bg-surface-soft min-h-11"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-3">
              <Button href="/events" variant="secondary" size="lg" className="w-full" onClick={() => setOpen(false)}>
                Host an Event
              </Button>
              <Button href="/book" variant="primary" size="lg" className="w-full" onClick={() => setOpen(false)}>
                Book Now
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
