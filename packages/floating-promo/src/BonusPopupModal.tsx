"use client";

import { Coins, Dices, Sparkles, X } from "lucide-react";
import { CtaLink } from "./CtaLink";
import { useFloatingPromoInternal } from "./context";

function formatTimerPart(value: number) {
  return String(value).padStart(2, "0");
}

function TimerBox({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-2xl font-bold tabular-nums text-[var(--fp-timer-text,#1A1A1A)] shadow-sm sm:h-14 sm:w-14 sm:text-3xl">
        {value}
      </span>
      <span className="text-[10px] font-medium uppercase tracking-wider text-white/75 sm:text-xs">
        {label}
      </span>
    </div>
  );
}

export function BonusPopupModal() {
  const { view, minimize, secondsLeft, config } = useFloatingPromoInternal();
  const { copy, ctaUrlEncoded, headingClassName = "" } = config;

  if (view !== "expanded") return null;

  const minutes = formatTimerPart(Math.floor(secondsLeft / 60));
  const seconds = formatTimerPart(secondsLeft % 60);

  return (
    <>
      <button
        type="button"
        className="fixed inset-0 z-[54] cursor-pointer bg-black/45 backdrop-blur-[2px]"
        aria-label={copy.bonus.ariaMinimize}
        onClick={minimize}
      />

      <div className="pointer-events-none fixed inset-0 z-[55] flex items-center justify-center px-4">
        <div
          role="dialog"
          aria-modal="false"
          aria-live="polite"
          className="pointer-events-auto w-[min(calc(100vw-1.5rem),440px)]"
        >
          <div className="relative pt-12 sm:pt-14">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-8 left-1/2 z-10 flex -translate-x-1/2 items-end gap-1 sm:-top-10 sm:gap-2"
            >
              <span className="flex h-12 w-12 -rotate-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--fp-accent)] to-[var(--fp-primary)] text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] sm:h-14 sm:w-14">
                <Dices className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={2.2} />
              </span>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--fp-primary)] to-[var(--fp-primary-dark)] text-white shadow-[0_10px_28px_rgba(0,0,0,0.25)] ring-2 ring-white/30 sm:h-16 sm:w-16">
                <span
                  className={`${headingClassName} text-lg font-black sm:text-xl`}
                >
                  777
                </span>
              </span>
              <span className="flex h-12 w-12 rotate-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--fp-primary-light)] to-[var(--fp-primary)] text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] sm:h-14 sm:w-14">
                <Coins className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={2.2} />
              </span>
            </div>

            <article className="relative overflow-hidden rounded-[32px] bg-gradient-to-b from-[var(--fp-primary)] via-[var(--fp-primary-mid)] to-[var(--fp-primary-dark)] px-6 pb-6 pt-9 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.35)] sm:px-8 sm:pb-8 sm:pt-11">
              <button
                type="button"
                onClick={minimize}
                className="absolute right-3 top-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25"
                aria-label={copy.bonus.ariaMinimize}
              >
                <X className="h-5 w-5" aria-hidden />
              </button>

              <div className="text-center text-white">
                <h2
                  className={`${headingClassName} text-xl font-black leading-tight tracking-wide sm:text-2xl`}
                >
                  {copy.bonus.headline}
                </h2>
                <p className="mt-3 text-base text-white/85 sm:text-lg">
                  {copy.bonus.timerHint}
                </p>

                <div className="mt-6 flex items-center justify-center gap-3 sm:mt-7 sm:gap-4">
                  <TimerBox
                    value={minutes}
                    label={copy.bonus.timerMinutesLabel}
                  />
                  <span className="mb-6 text-3xl font-bold text-white">:</span>
                  <TimerBox
                    value={seconds}
                    label={copy.bonus.timerSecondsLabel}
                  />
                </div>

                <div
                  aria-hidden
                  className="mx-auto my-6 h-px w-full max-w-[280px] bg-white/20 sm:my-7"
                />

                <p className="text-lg font-bold leading-snug text-[var(--fp-accent)] sm:text-xl">
                  <Sparkles
                    className="mr-1 inline h-5 w-5 -translate-y-px text-[var(--fp-accent)]"
                    aria-hidden
                  />
                  {copy.bonus.offerLine}
                </p>

                <CtaLink
                  encodedUrl={ctaUrlEncoded}
                  className="mt-6 block w-full sm:mt-7"
                  aria-label={copy.bonus.cta}
                >
                  <span className="fp-cta-pulse inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center rounded-xl bg-white px-6 text-lg font-bold text-[var(--fp-primary)] transition-colors hover:bg-[var(--fp-primary-light)] hover:text-[var(--fp-primary-dark)] sm:min-h-[56px]">
                    {copy.bonus.cta}
                  </span>
                </CtaLink>
              </div>
            </article>
          </div>
        </div>
      </div>
    </>
  );
}
