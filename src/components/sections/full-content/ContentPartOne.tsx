import Image from "next/image";
import { ShieldCheck, Tv, Sparkles } from "lucide-react";
import EncodedCtaButton from "@/components/ui/EncodedCtaButton";
import SectionCta from "@/components/ui/SectionCta";
import siteData from "@/data/siteData";

const cardIcons = [Tv, Sparkles, ShieldCheck] as const;

export default function ContentPartOne() {
  return (
    <section
      id="casino-en-vivo"
      className="section-surface px-4 py-12 sm:py-16"
    >
      <div className="mx-auto w-full min-w-0 max-w-6xl">
        <span className="eyebrow-brand">{siteData.contentPartOneEyebrow}</span>
        <h2 className="heading-display mt-2 text-2xl sm:text-3xl md:text-4xl">
          {siteData.contentPartOneTitle}
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg">
          {siteData.contentPartOneIntro}
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {siteData.contentPartOneCards.map((card, i) => {
            const Icon = cardIcons[i] ?? Tv;
            return (
              <article
                key={card.title}
                className="card-glow flex flex-col gap-3 rounded-2xl p-5 sm:p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-brand-primary-light)] text-[var(--color-brand-primary)]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold uppercase tracking-tight text-white sm:text-xl">
                  {card.title}
                </h3>
                <p className="text-base leading-relaxed text-[var(--color-text-muted)]">
                  {card.text}
                </p>
              </article>
            );
          })}
        </div>

        <EncodedCtaButton
          encodedUrl={siteData.primaryCtaUrlEncoded}
          className="mt-8 block w-full min-w-0 max-w-full"
        >
          <div className="min-w-0 overflow-hidden rounded-2xl border border-[var(--color-border)] shadow-[0_0_32px_var(--color-brand-glow-soft)] sm:rounded-3xl">
            <Image
              src="/images/live.webp"
              alt={`Live casino — ${siteData.brandName}`}
              width={1774}
              height={887}
              sizes="(max-width: 1024px) 100vw, 1200px"
              className="h-auto w-full min-w-0 max-w-full object-cover"
              priority={false}
            />
          </div>
        </EncodedCtaButton>

        <SectionCta
          label={siteData.liveSectionCtaText}
          className="mt-8"
          aria-label={`${siteData.liveSectionCtaText} — ${siteData.brandName}`}
        />
      </div>
    </section>
  );
}
