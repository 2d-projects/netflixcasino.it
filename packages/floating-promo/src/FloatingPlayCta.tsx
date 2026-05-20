"use client";

import { useEffect, useState } from "react";
import { Play, Sparkles } from "lucide-react";
import { CtaLink } from "./CtaLink";
import { useFloatingPromoInternal } from "./context";

export function FloatingPlayCta() {
  const { config } = useFloatingPromoInternal();
  const { copy, ctaUrlEncoded, headingClassName = "" } = config;
  const scrollShowOffset = config.scrollShowOffset ?? 320;

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (scrollShowOffset <= 0) {
      setVisible(true);
      return;
    }

    const onScroll = () => setVisible(window.scrollY > scrollShowOffset);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [scrollShowOffset]);

  return (
    <div
      className={`transition-[opacity,transform] duration-300 motion-reduce:transition-none ${
        visible
          ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
          : "pointer-events-none h-0 w-0 overflow-hidden opacity-0"
      }`}
      aria-hidden={!visible}
    >
      <CtaLink
        encodedUrl={ctaUrlEncoded}
        className="group block"
        aria-label={copy.floating.ariaLabel}
      >
        <div className="relative rounded-2xl bg-gradient-to-r from-[var(--fp-border-start)] via-[var(--fp-primary)] to-[var(--fp-primary-dark)] p-[2px] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.35)] transition-shadow duration-300 group-hover:shadow-[0_16px_48px_-10px_rgba(0,0,0,0.45)]">
          <span
            aria-hidden
            className="absolute -inset-2 rounded-3xl bg-[var(--fp-primary)]/35 blur-lg motion-safe:animate-pulse motion-reduce:hidden"
          />

          <div className="fp-cta-pulse relative flex min-h-[52px] items-center gap-2.5 overflow-hidden rounded-[14px] border border-white/15 bg-gradient-to-br from-[var(--fp-primary)] via-[var(--fp-primary-mid)] to-[var(--fp-primary-dark)] px-3 py-2.5 pr-4 text-white sm:min-h-[56px] sm:gap-3 sm:px-3.5 sm:pr-5">
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[14px] bg-[linear-gradient(105deg,transparent_35%,rgba(255,255,255,0.2)_50%,transparent_65%)] opacity-60"
            />

            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-inset ring-white/25 backdrop-blur-sm sm:h-11 sm:w-11">
              <Play
                className="h-5 w-5 fill-white text-white drop-shadow-sm"
                strokeWidth={0}
                aria-hidden
              />
            </span>

            <span className="relative flex min-w-0 flex-col items-start leading-none">
              <span
                className={`${headingClassName} text-lg font-black uppercase tracking-[0.12em] sm:text-xl`}
              >
                {copy.floating.label}
              </span>
              {copy.floating.subline ? (
                <span className="mt-0.5 hidden items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75 sm:flex">
                  <Sparkles
                    className="h-3 w-3 text-[var(--fp-accent)]"
                    aria-hidden
                  />
                  {copy.floating.subline}
                </span>
              ) : null}
            </span>
          </div>
        </div>
      </CtaLink>
    </div>
  );
}
