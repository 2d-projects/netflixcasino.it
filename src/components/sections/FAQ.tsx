import { faqItems } from "@/data/faqData";
import siteData from "@/data/siteData";
import SectionCta from "@/components/ui/SectionCta";

export default function FAQ() {
  return (
    <section
      id="faq"
      className="section-surface scroll-mt-20 px-4 py-12 sm:py-16 md:scroll-mt-24"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto w-full max-w-4xl">
        <span className="eyebrow-brand">{siteData.faqEyebrow}</span>
        <h2
          id="faq-heading"
          className="heading-display mt-2 text-2xl sm:text-3xl md:text-4xl"
        >
          {siteData.faqTitle} — {siteData.brandName}
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg">
          {siteData.faqIntro}
        </p>
        <div className="mt-6 space-y-3">
          {faqItems.map((item) => (
            <details
              key={item.question}
              className="group card-glow rounded-2xl px-5 py-4 open:border-[var(--color-border-strong)] open:shadow-[0_0_24px_var(--color-brand-glow-soft)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-white sm:text-lg">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-brand-primary-light)] text-xl font-light text-[var(--color-brand-primary)] transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 border-t border-[var(--color-border)] pt-3 text-base leading-relaxed text-[var(--color-text-muted)]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
        <SectionCta
          label={siteData.faqCtaText}
          className="mt-10"
          aria-label={`${siteData.faqCtaText} — ${siteData.brandName}`}
        />
      </div>
    </section>
  );
}
