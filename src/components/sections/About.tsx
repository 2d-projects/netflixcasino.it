import siteData from "@/data/siteData";
import SectionCta from "@/components/ui/SectionCta";
import AboutRow from "./AboutRow";

export default function About() {
  return (
    <section id="about" className="section-surface-alt px-4 pb-12 sm:pb-16">
      <div className="mx-auto max-w-6xl">
        <div className="card-glow overflow-hidden rounded-2xl">
          <div className="flex items-center gap-3 border-b border-[var(--color-border)] bg-[var(--color-brand-primary-light)] px-5 py-4 sm:px-6 sm:py-5">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[var(--color-brand-primary)] shadow-[0_0_8px_var(--color-brand-glow)]"
            />
            <h2 className="text-base font-bold uppercase tracking-wide text-white sm:text-lg md:text-xl">
              {siteData.aboutTitle}
            </h2>
          </div>
          <table className="w-full border-collapse">
            <tbody>
              {siteData.aboutRows.map((row, i) => (
                <AboutRow
                  key={row.label}
                  icon={row.icon}
                  label={row.label}
                  value={row.value}
                  isFirst={i === 0}
                />
              ))}
            </tbody>
          </table>
        </div>
        <SectionCta
          label={siteData.aboutCtaText}
          className="mt-8"
          aria-label={`${siteData.aboutCtaText} — ${siteData.brandName}`}
        />
      </div>
    </section>
  );
}
