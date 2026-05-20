import { Gift, Headphones, Shield, Smartphone } from "lucide-react";
import siteData from "@/data/siteData";

const icons = [Shield, Gift, Headphones, Smartphone] as const;

export default function HeroFeatureBar() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {siteData.features.map((label, i) => {
        const Icon = icons[i] ?? Shield;
        return (
          <li
            key={label}
            className="card-glow flex items-center gap-3 rounded-xl px-3 py-3 sm:flex-col sm:py-4 sm:text-center"
          >
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-brand-primary)]">
              <Icon className="h-4 w-4" />
            </span>
            <span className="text-xs font-bold uppercase leading-snug tracking-[0.05em] text-[var(--color-text-primary)]">
              {label}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
