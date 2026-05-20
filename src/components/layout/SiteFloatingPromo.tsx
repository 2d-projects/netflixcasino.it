"use client";

import type { ReactNode } from "react";
import {
  FloatingPromoProvider,
  FloatingPromoStack,
} from "@floating-promo";
import { netflixCasinoFloatingPromoConfig } from "@/config/floatingPromoConfig";
import { orbitron } from "@/lib/fonts";

export function SiteFloatingPromoProvider({ children }: { children: ReactNode }) {
  return (
    <FloatingPromoProvider
      config={{
        ...netflixCasinoFloatingPromoConfig,
        headingClassName: orbitron.className,
      }}
    >
      {children}
    </FloatingPromoProvider>
  );
}

export function SiteFloatingPromoStack() {
  return <FloatingPromoStack />;
}
