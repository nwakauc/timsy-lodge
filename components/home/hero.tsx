import Image from "next/image";
import { ArrowRight, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { property } from "@/data/property";
import { HeroDecoration } from "./hero-decoration";

export function Hero() {
  return (
    <section className="home-hero relative overflow-hidden bg-background">
      <div className="home-hero__halo home-hero__halo--one" aria-hidden />
      <div className="home-hero__halo home-hero__halo--two" aria-hidden />
      <div className="home-hero__peach home-hero__peach--one" aria-hidden />
      <div className="home-hero__peach home-hero__peach--two" aria-hidden />
      <HeroDecoration />
      <Container className="home-hero__container relative">
        <div className="home-hero__copy relative z-10">
          <p className="text-sm font-semibold tracking-wide text-brand-dark mb-3">Welcome to</p>
          <h1 className="font-display font-bold text-6xl sm:text-7xl leading-[0.95] text-foreground">
            Timcy
            <br />
            Lodge
          </h1>
          <span className="mt-6 mb-6 block h-1 w-16 rounded-full bg-brand" />
          <p className="max-w-[16rem] text-[15px] leading-6 text-foreground/80">{property.tagline}</p>

          <div className="mt-7 flex flex-wrap gap-4">
            <Button href="/book" variant="secondary" size="lg" className="border-brand/50 px-7">
              Check Availability
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
            <Button href="/events" variant="outline" size="lg" className="border-brand/70 px-7">
              Host an Event
              <UsersRound className="h-4 w-4 text-brand-dark" aria-hidden />
            </Button>
          </div>
        </div>

        <div className="home-hero__image relative">
          <div className="home-hero__image-frame relative overflow-hidden shadow-soft">
            <Image
              src="/images/hero/exterior-sunset.jpg"
              alt="Timcy Lodge exterior in Parklands at sunset, with palm trees and secure parking"
              fill
              priority
              sizes="(min-width: 1024px) 64vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
