"use client";

import { Gift } from "lucide-react";
import { useFloatingPromoInternal } from "./context";

export function BonusGiftButton() {
  const { view, expand, config } = useFloatingPromoInternal();

  if (view !== "minimized") return null;

  return (
    <button
      type="button"
      aria-label={config.copy.bonus.ariaExpand}
      onClick={expand}
      className="fp-cta-pulse relative pointer-events-auto flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center rounded-[18px] bg-gradient-to-br from-[var(--fp-primary)] via-[var(--fp-primary-mid)] to-[var(--fp-primary-dark)] shadow-[0_8px_28px_-8px_rgba(0,0,0,0.35)]"
    >
      <Gift className="h-6 w-6 text-white" strokeWidth={2.25} />
      <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[var(--fp-accent)] ring-2 ring-[var(--fp-primary)] motion-safe:animate-pulse motion-reduce:hidden" />
    </button>
  );
}
