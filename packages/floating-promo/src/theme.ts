import type { FloatingPromoTheme } from "./types";

export function themeToCssVars(
  theme: FloatingPromoTheme,
): Record<string, string> {
  return {
    "--fp-primary": theme.primary,
    "--fp-primary-mid": theme.primaryMid,
    "--fp-primary-dark": theme.primaryDark,
    "--fp-primary-light": theme.primaryLight,
    "--fp-accent": theme.accent,
    "--fp-border-start": theme.borderGradientStart ?? theme.primary,
  };
}
