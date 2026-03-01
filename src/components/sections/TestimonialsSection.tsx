"use client";

import { Star } from "lucide-react";
import { FadeIn, StaggerSlideUp } from "@/lib/motion";

const reviews = [
  {
    name: "Sarah M.",
    location: "Short North",
    rating: 5,
    text: "ShineUP has been cleaning our Airbnb for 6 months. Same-day turnovers every time and our reviews mention how spotless the place is. Couldn't ask for more.",
  },
  {
    name: "James & Lisa K.",
    location: "Dublin",
    rating: 5,
    text: "We use them for bi-weekly house cleaning. Same team every visit, they know our home. Professional and trustworthy.",
  },
  {
    name: "Mike T.",
    location: "German Village",
    rating: 5,
    text: "Booked a move-out clean last minute. They fit us in and we got our full deposit back. Highly recommend.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-12 lg:py-20 bg-muted/40" id="testimonials">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground lg:text-5xl">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-base text-muted-foreground lg:text-lg">
            Real reviews from Columbus hosts and homeowners.
          </p>
        </FadeIn>
        <StaggerSlideUp className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8" staggerDelay={0.1}>
          {reviews.map((review) => (
            <div
              key={review.name}
              className="card-shineup flex flex-col p-6 lg:p-8"
            >
              <div className="flex gap-1 text-primary shrink-0" aria-hidden>
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm text-muted-foreground leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </p>
              <p className="mt-4 text-sm font-semibold text-foreground">{review.name}</p>
              <p className="text-xs text-muted-foreground">{review.location}</p>
            </div>
          ))}
        </StaggerSlideUp>
      </div>
    </section>
  );
}
