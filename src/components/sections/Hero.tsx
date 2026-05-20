import Image from "next/image";
import { Play } from "lucide-react";
import siteData from "@/data/siteData";
import Button from "../ui/Button";
import EncodedCtaButton from "../ui/EncodedCtaButton";
import HeroFeatureBar from "../ui/HeroFeatureBar";

export default function Hero() {
  return (
    <section
      id="top"
      className="bg-hero-cinematic flex w-full min-w-0 max-w-[100vw] flex-col items-center pb-10 pt-2 text-white md:pb-14"
    >
      <div className="relative z-[1] mx-auto w-full min-w-0 max-w-6xl px-4">
        <h1 className="heading-display text-center text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] lg:leading-tight">
          <span className="text-[var(--color-text-primary)]">
            {siteData.heroTitleLine1}{" "}
          </span>
          <span className="text-[var(--color-brand-primary)]">
            {siteData.heroTitleAccent}
          </span>
        </h1>

        <EncodedCtaButton
          encodedUrl={siteData.primaryCtaUrlEncoded}
          className="mt-4 block w-full min-w-0 max-w-full"
        >
          <div className="min-w-0 overflow-hidden rounded-2xl border border-[var(--color-border)] shadow-[0_0_40px_var(--color-brand-glow-soft)] sm:rounded-3xl">
            <Image
              src="/images/hero.webp"
              alt={siteData.heroImageAlt}
              width={2076}
              height={758}
              sizes="(max-width: 1024px) 100vw, 1200px"
              priority
              className="h-auto w-full min-w-0 max-w-full object-cover"
            />
          </div>
        </EncodedCtaButton>

        <div className="mx-auto mt-5 flex max-w-md justify-center">
          <p className="card-glow rounded-full px-5 py-2.5 text-center text-sm font-bold uppercase tracking-wide text-[var(--color-text-primary)] sm:text-base">
            <span className="text-[var(--color-brand-primary)]">
              {siteData.heroBonusHighlight}
            </span>
          </p>
        </div>

        <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg">
          {siteData.heroDescription}
        </p>

        <div className="mt-6 flex justify-center">
          <EncodedCtaButton
            encodedUrl={siteData.primaryCtaUrlEncoded}
            className="w-full min-w-0 max-w-md sm:w-auto"
          >
            <Button
              size="2xl"
              width="full"
              variant="glow"
              className="gap-2 sm:w-auto"
            >
              <Play className="h-5 w-5 fill-current" aria-hidden />
              {siteData.buttonText}
            </Button>
          </EncodedCtaButton>
        </div>

        <div className="mt-8">
          <HeroFeatureBar />
        </div>
      </div>
    </section>
  );
}
