"use client";

import { BonusGiftButton } from "./BonusGiftButton";
import { FloatingPlayCta } from "./FloatingPlayCta";

type Props = {
  className?: string;
};

/** Fixed bottom-right stack: gift icon + Play button */
export function FloatingPromoStack({ className = "" }: Props) {
  return (
    <div
      className={`pointer-events-none fixed right-3 z-50 flex flex-col items-end gap-3 sm:right-5 ${className}`.trim()}
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <BonusGiftButton />
      <FloatingPlayCta />
    </div>
  );
}
