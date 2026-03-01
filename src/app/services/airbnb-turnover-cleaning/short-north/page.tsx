import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CTABanner } from "@/components/layout/CTABanner";
import { FadeIn, FadeInMount } from "@/lib/motion";

export default function ShortNorthAirbnbPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      <Breadcrumbs path="services/airbnb-turnover-cleaning/short-north" />
      <FadeInMount duration={0.45} delay={0}>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground lg:text-5xl">
          Airbnb Cleaning in Short North
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Geo-localized proof of concept page.
        </p>
      </FadeInMount>
      <FadeIn className="mt-8">
        <div className="rounded-xl border border-dashed border-border bg-muted/30 p-8 text-center text-muted-foreground">
          Content coming in Sprint 2.
        </div>
      </FadeIn>
      <CTABanner />
    </div>
  );
}
