import { Gift, RefreshCw, Euro } from "lucide-react";
import siteData from "@/data/siteData";

const icons = [Gift, RefreshCw, Euro] as const;

export default function BonusPromoCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {siteData.promoBonusCards.map((card, i) => {
        const Icon = icons[i] ?? Gift;
        return (
          <article
            key={card.id}
            className="card-glow card-glow-pulse flex flex-col overflow-hidden rounded-[var(--radius-card)]"
          >
            <div className="border-b border-[var(--color-border)] bg-[var(--color-brand-primary-light)] px-4 py-2.5 text-center">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-brand-primary)]">
                {card.tabLabel}
              </span>
            </div>
            <div className="flex flex-1 flex-col items-center gap-3 px-4 py-5 text-center">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-raised)] text-[var(--color-brand-primary)] shadow-[0_0_16px_var(--color-brand-glow-soft)]">
                <Icon className="h-6 w-6" strokeWidth={2} />
              </span>
              <p className="bonus-value bonus-value-accent">{card.mainValue}</p>
              {card.subValue ? (
                <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-text-primary)]">
                  {card.subValue}
                </p>
              ) : null}
              <p className="mt-auto text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
                {card.footer}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
