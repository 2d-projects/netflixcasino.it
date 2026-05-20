export type FloatingPromoTheme = {
  /** Main brand color, e.g. #DA291C */
  primary: string;
  primaryMid: string;
  primaryDark: string;
  primaryLight: string;
  accent: string;
  /** Optional border gradient start for Play button */
  borderGradientStart?: string;
};

export type FloatingPromoCopy = {
  floating: {
    label: string;
    subline?: string;
    ariaLabel: string;
  };
  bonus: {
    headline: string;
    timerHint: string;
    offerLine: string;
    cta: string;
    timerMinutesLabel: string;
    timerSecondsLabel: string;
    ariaMinimize: string;
    ariaExpand: string;
  };
};

export type FloatingPromoConfig = {
  theme: FloatingPromoTheme;
  copy: FloatingPromoCopy;
  /** Base64-encoded offer URL (same as EncodedCtaButton elsewhere) */
  ctaUrlEncoded: string;
  /** Optional class for headlines (e.g. next/font className) */
  headingClassName?: string;
  /** Delay before first popup show (ms). Default 15000 */
  initialDelayMs?: number;
  /** Countdown length in seconds. Default 60 */
  initialTimerSeconds?: number;
  /** Scroll offset before Play button appears. Default 320 */
  scrollShowOffset?: number;
  /** Storybook / preview: skip auto-reveal timer */
  previewView?: "expanded" | "minimized";
};
