import siteData from "@/data/siteData";
import SectionCta from "@/components/ui/SectionCta";

export default function ContentPartTwo() {
  const head = "table-head-brand p-3 text-left text-xs font-bold uppercase tracking-[0.12em] sm:p-4 sm:text-sm";
  const cell = "p-3 align-top text-sm text-[var(--color-text-muted)] sm:p-4 sm:text-base";

  return (
    <section id="tragamonedas" className="section-surface px-4 py-12 sm:py-16">
      <div className="mx-auto w-full min-w-0 max-w-6xl space-y-12">
        <article className="space-y-4">
          <span className="eyebrow-brand">{siteData.contentPartTwoEyebrow}</span>
          <h2 className="heading-display mt-2 text-2xl sm:text-3xl md:text-4xl">
            {siteData.contentPartTwoTitle}
          </h2>
          <p className="max-w-3xl text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg">
            {siteData.contentPartTwoIntro}
          </p>

          <div className="grid gap-4 pt-2 md:grid-cols-2">
            {siteData.contentPartTwoCategoryCards.map((card) => (
              <div key={card.title} className="card-glow rounded-2xl p-5 sm:p-6">
                <h3 className="text-lg font-bold uppercase tracking-tight text-white sm:text-xl">
                  {card.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[var(--color-text-muted)]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </article>

        <article className="space-y-4">
          <h2 className="heading-display text-2xl sm:text-3xl">
            Slot popolari e RTP
          </h2>
          <div className="-mx-2 overflow-x-auto rounded-2xl border border-[var(--color-border)] card-glow sm:mx-0">
            <table className="w-full min-w-[420px] border-collapse text-left">
              <thead>
                <tr>
                  <th className={head}>Gioco</th>
                  <th className={head}>Provider</th>
                  <th className={head}>RTP / tipo</th>
                </tr>
              </thead>
              <tbody>
                {siteData.contentPartTwoRtpRows.map((r, i) => (
                  <tr
                    key={r.game}
                    className={`${i % 2 === 0 ? "bg-[var(--color-surface-card)]" : "bg-[var(--color-surface-raised)]"} ${i !== 0 ? "border-t border-[var(--color-border)]" : ""}`}
                  >
                    <td className={`${cell} font-semibold text-white`}>
                      {r.game}
                    </td>
                    <td className={cell}>{r.provider}</td>
                    <td className={cell}>{r.info}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <SectionCta
            label={siteData.slotsSectionCtaText}
            className="mt-8"
            aria-label={`${siteData.slotsSectionCtaText} — ${siteData.brandName}`}
          />
        </article>
      </div>
    </section>
  );
}
