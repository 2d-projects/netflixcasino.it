import type { FloatingPromoConfig } from "@floating-promo";
import siteData from "@/data/siteData";

export const netflixCasinoFloatingPromoConfig: FloatingPromoConfig = {
  theme: {
    primary: "#e50914",
    primaryMid: "#cb1415",
    primaryDark: "#9c0f11",
    primaryLight: "rgba(229, 9, 20, 0.18)",
    accent: "#e1615e",
    borderGradientStart: "#ff4d55",
  },
  copy: {
    floating: {
      label: siteData.floatingCtaLabel,
      subline: siteData.floatingCtaSubline,
      ariaLabel: siteData.floatingCtaAriaLabel,
    },
    bonus: {
      headline: siteData.bonusPopupHeadline,
      timerHint: siteData.bonusPopupTimerHint,
      offerLine: siteData.bonusPopupOfferLine,
      cta: siteData.bonusPopupCta,
      timerMinutesLabel: siteData.bonusPopupTimerMinutesLabel,
      timerSecondsLabel: siteData.bonusPopupTimerSecondsLabel,
      ariaMinimize: siteData.bonusPopupAriaMinimize,
      ariaExpand: siteData.bonusPopupAriaExpand,
    },
  },
  ctaUrlEncoded: siteData.primaryCtaUrlEncoded,
  initialTimerSeconds: siteData.bonusPopupInitialTimerSeconds,
};
