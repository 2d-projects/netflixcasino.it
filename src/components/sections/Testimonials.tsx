import { Quote, Star } from "lucide-react";
import siteData from "@/data/siteData";
import Button from "@/components/ui/Button";
import EncodedCtaButton from "@/components/ui/EncodedCtaButton";

type StarsProps = {
  count: number;
};

function Stars({ count }: StarsProps) {
  return (
    <div
      className="flex gap-0.5 text-[var(--color-coral)]"
      aria-label={`${count} su 5 stelle`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < count
              ? "fill-[var(--color-coral)]"
              : "fill-transparent text-[var(--color-border)]"
          }`}
        />
      ))}
    </div>
  );
}

type AvatarProps = {
  initials: string;
};

function Avatar({ initials }: AvatarProps) {
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-gradient-to-br from-[var(--color-brand-primary-light)] to-[var(--color-surface-raised)] text-base font-bold text-[var(--color-brand-primary)]">
      {initials}
    </div>
  );
}

export default function Testimonials() {
  const {
    testimonialsTitle,
    testimonialsIntroLine,
    testimonialsIntroDescription,
    testimonialsCtaPrimary,
    testimonialsCtaSecondary,
    testimonialsList,
    testimonialDaysLabel,
    testimonialsGoogleScore,
    testimonialsGoogleCount,
    testimonialsGoogleLabel,
    testimonialsEyebrow,
  } = siteData;

  if (!testimonialsList?.length) return null;

  return (
    <section
      id="testimonials"
      className="section-surface-alt px-4 py-12 sm:py-16"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto w-full max-w-6xl">
        <span className="eyebrow-brand">{testimonialsEyebrow}</span>
        <h2
          id="testimonials-heading"
          className="heading-display mt-2 text-2xl sm:text-3xl md:text-4xl"
        >
          {testimonialsTitle}
        </h2>

        <div className="card-glow mt-6 flex flex-col items-stretch gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex shrink-0 items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-brand-primary-light)] text-2xl font-bold text-[var(--color-brand-primary)] shadow-[0_0_16px_var(--color-brand-glow-soft)]">
              {testimonialsGoogleScore}
            </div>
            <div className="flex flex-col gap-1">
              <Stars count={Math.round(Number(testimonialsGoogleScore))} />
              <p className="text-sm text-[var(--color-text-muted)]">
                {testimonialsGoogleCount.toLocaleString("it-IT")}{" "}
                {testimonialsGoogleLabel}
              </p>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-1 border-t border-[var(--color-border)] pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
            <p className="text-base font-semibold leading-relaxed text-white sm:text-lg">
              {testimonialsIntroLine}
            </p>
            <p className="text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
              {testimonialsIntroDescription}
            </p>
          </div>
          <div className="flex shrink-0 sm:ml-auto">
            <EncodedCtaButton encodedUrl={siteData.primaryCtaUrlEncoded}>
              <Button size="md" width="fit" variant="glow" className="px-5">
                {testimonialsCtaPrimary}
              </Button>
            </EncodedCtaButton>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {testimonialsList.map((t) => (
            <article
              key={t.id}
              className="card-glow relative flex flex-col gap-3 overflow-hidden rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:shadow-[0_0_28px_var(--color-brand-glow-soft)] sm:p-6"
            >
              <Quote
                className="pointer-events-none absolute right-4 top-4 h-12 w-12 text-[var(--color-brand-primary-light)]"
                aria-hidden="true"
              />
              <div className="flex items-center gap-3">
                <Avatar initials={t.initials} />
                <div className="flex flex-col">
                  <span className="text-base font-semibold text-white">
                    {t.name}
                  </span>
                  <span className="text-xs text-[var(--color-text-dim)]">
                    {t.daysAgo} {testimonialDaysLabel}
                  </span>
                </div>
              </div>
              <Stars count={t.rating} />
              <blockquote className="relative text-base leading-relaxed text-[var(--color-text-muted)]">
                {t.text}
              </blockquote>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <EncodedCtaButton encodedUrl={siteData.primaryCtaUrlEncoded}>
            <Button size="lg" variant="glow" className="px-6">
              {testimonialsCtaSecondary}
            </Button>
          </EncodedCtaButton>
        </div>
      </div>
    </section>
  );
}
