import * as react_jsx_runtime from 'react/jsx-runtime';
import { ReactNode } from 'react';

type FloatingPromoTheme = {
    /** Main brand color, e.g. #DA291C */
    primary: string;
    primaryMid: string;
    primaryDark: string;
    primaryLight: string;
    accent: string;
    /** Optional border gradient start for Play button */
    borderGradientStart?: string;
};
type FloatingPromoCopy = {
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
type FloatingPromoConfig = {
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

declare function themeToCssVars(theme: FloatingPromoTheme): Record<string, string>;

type View = "hidden" | "expanded" | "minimized";
type PublicContext = {
    view: View;
    expand: () => void;
};
declare function useFloatingPromo(): PublicContext;
type ProviderProps = {
    config: FloatingPromoConfig;
    children: ReactNode;
};
declare function FloatingPromoProvider({ config, children }: ProviderProps): react_jsx_runtime.JSX.Element;

type Props = {
    className?: string;
};
/** Fixed bottom-right stack: gift icon + Play button */
declare function FloatingPromoStack({ className }: Props): react_jsx_runtime.JSX.Element;

declare function BonusGiftButton(): react_jsx_runtime.JSX.Element | null;

declare function FloatingPlayCta(): react_jsx_runtime.JSX.Element;

export { BonusGiftButton, FloatingPlayCta, type FloatingPromoConfig, type FloatingPromoCopy, FloatingPromoProvider, FloatingPromoStack, type FloatingPromoTheme, themeToCssVars, useFloatingPromo };
