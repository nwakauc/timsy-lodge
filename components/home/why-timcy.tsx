import Image from "next/image";
import { MapPin, ShieldCheck, HeartHandshake } from "lucide-react";
import { Container } from "@/components/ui/container";
import { VideoModalTrigger } from "./video-modal-trigger";

const benefits = [
  {
    icon: MapPin,
    title: "Great Location",
    description: "Close to beaches, shops & restaurants",
  },
  {
    icon: ShieldCheck,
    title: "Peace of Mind",
    description: "Safe, secure and well maintained",
  },
  {
    icon: HeartHandshake,
    title: "Warm Hospitality",
    description: "We treat every guest like family",
  },
];

export function WhyTimcy() {
  return (
    <section className="py-14 sm:py-20">
      <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-card">
          <Image
            src="/images/gallery/living-room-tv.jpg"
            alt="Timcy Lodge living room with sofas and a wall-mounted TV"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/10">
            <VideoModalTrigger />
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold tracking-wide text-brand-dark mb-2">Why Timcy Lodge?</p>
          <h2 className="font-display text-3xl sm:text-4xl leading-tight text-foreground">
            A place to relax,
            <br />
            connect and create memories.
          </h2>
          <p className="mt-4 text-muted">
            Whether you&apos;re here for business, a family holiday or a special occasion, Timcy Lodge
            offers a warm and welcoming environment with everything you need for a comfortable and
            memorable stay.
          </p>

          <div className="mt-8 space-y-5">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-dark">
                  <benefit.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{benefit.title}</h3>
                  <p className="text-sm text-muted">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
