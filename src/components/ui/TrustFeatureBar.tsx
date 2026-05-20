import { Gift, Headphones, Percent, Shield, Smartphone } from "lucide-react";
import siteData from "@/data/siteData";

const icons = [Shield, Gift, Percent, Headphones, Smartphone] as const;

export default function TrustFeatureBar() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {siteData.trustFeatureBar.map((item, i) => {
        const Icon = icons[i] ?? Shield;
        return (
          <li
            key={item.label}
            className="card-glow flex items-center gap-3 rounded-xl px-3 py-3 sm:flex-col sm:px-4 sm:py-4 sm:text-center"
          >
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-brand-primary)]">
              <Icon className="h-4 w-4" />
            </span>
            <span className="text-xs font-bold uppercase leading-snug tracking-[0.06em] text-[var(--color-text-primary)] sm:text-[0.65rem]">
              {item.label}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
