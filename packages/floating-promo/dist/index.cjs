'use strict';

var react = require('react');
var lucideReact = require('lucide-react');
var jsxRuntime = require('react/jsx-runtime');

// src/theme.ts
function themeToCssVars(theme) {
  return {
    "--fp-primary": theme.primary,
    "--fp-primary-mid": theme.primaryMid,
    "--fp-primary-dark": theme.primaryDark,
    "--fp-primary-light": theme.primaryLight,
    "--fp-accent": theme.accent,
    "--fp-border-start": theme.borderGradientStart ?? theme.primary
  };
}
function CtaLink({
  encodedUrl,
  children,
  className = "",
  "aria-label": ariaLabel = "Open offer"
}) {
  const handleClick = () => {
    try {
      const decoded = atob(encodedUrl);
      if (decoded && typeof window !== "undefined") {
        window.open(decoded, "_blank", "noopener,noreferrer");
      }
    } catch {
    }
  };
  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleClick();
    }
  };
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      role: "button",
      tabIndex: 0,
      onClick: handleClick,
      onKeyDown: handleKeyDown,
      "aria-label": ariaLabel,
      className: `cursor-pointer bg-transparent outline-none focus-visible:outline-none ${className}`.trim(),
      children
    }
  );
}
function formatTimerPart(value) {
  return String(value).padStart(2, "0");
}
function TimerBox({ value, label }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: "flex h-12 w-12 items-center justify-center rounded-xl bg-white text-2xl font-bold tabular-nums text-[var(--fp-timer-text,#1A1A1A)] shadow-sm sm:h-14 sm:w-14 sm:text-3xl", children: value }),
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-[10px] font-medium uppercase tracking-wider text-white/75 sm:text-xs", children: label })
  ] });
}
function BonusPopupModal() {
  const { view, minimize, secondsLeft, config } = useFloatingPromoInternal();
  const { copy, ctaUrlEncoded, headingClassName = "" } = config;
  if (view !== "expanded") return null;
  const minutes = formatTimerPart(Math.floor(secondsLeft / 60));
  const seconds = formatTimerPart(secondsLeft % 60);
  return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      "button",
      {
        type: "button",
        className: "fixed inset-0 z-[54] cursor-pointer bg-black/45 backdrop-blur-[2px]",
        "aria-label": copy.bonus.ariaMinimize,
        onClick: minimize
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "pointer-events-none fixed inset-0 z-[55] flex items-center justify-center px-4", children: /* @__PURE__ */ jsxRuntime.jsx(
      "div",
      {
        role: "dialog",
        "aria-modal": "false",
        "aria-live": "polite",
        className: "pointer-events-auto w-[min(calc(100vw-1.5rem),440px)]",
        children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "relative pt-12 sm:pt-14", children: [
          /* @__PURE__ */ jsxRuntime.jsxs(
            "div",
            {
              "aria-hidden": true,
              className: "pointer-events-none absolute -top-8 left-1/2 z-10 flex -translate-x-1/2 items-end gap-1 sm:-top-10 sm:gap-2",
              children: [
                /* @__PURE__ */ jsxRuntime.jsx("span", { className: "flex h-12 w-12 -rotate-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--fp-accent)] to-[var(--fp-primary)] text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] sm:h-14 sm:w-14", children: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Dices, { className: "h-7 w-7 sm:h-8 sm:w-8", strokeWidth: 2.2 }) }),
                /* @__PURE__ */ jsxRuntime.jsx("span", { className: "flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--fp-primary)] to-[var(--fp-primary-dark)] text-white shadow-[0_10px_28px_rgba(0,0,0,0.25)] ring-2 ring-white/30 sm:h-16 sm:w-16", children: /* @__PURE__ */ jsxRuntime.jsx(
                  "span",
                  {
                    className: `${headingClassName} text-lg font-black sm:text-xl`,
                    children: "777"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntime.jsx("span", { className: "flex h-12 w-12 rotate-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--fp-primary-light)] to-[var(--fp-primary)] text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] sm:h-14 sm:w-14", children: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Coins, { className: "h-7 w-7 sm:h-8 sm:w-8", strokeWidth: 2.2 }) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsxs("article", { className: "relative overflow-hidden rounded-[32px] bg-gradient-to-b from-[var(--fp-primary)] via-[var(--fp-primary-mid)] to-[var(--fp-primary-dark)] px-6 pb-6 pt-9 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.35)] sm:px-8 sm:pb-8 sm:pt-11", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              "button",
              {
                type: "button",
                onClick: minimize,
                className: "absolute right-3 top-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25",
                "aria-label": copy.bonus.ariaMinimize,
                children: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.X, { className: "h-5 w-5", "aria-hidden": true })
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "text-center text-white", children: [
              /* @__PURE__ */ jsxRuntime.jsx(
                "h2",
                {
                  className: `${headingClassName} text-xl font-black leading-tight tracking-wide sm:text-2xl`,
                  children: copy.bonus.headline
                }
              ),
              /* @__PURE__ */ jsxRuntime.jsx("p", { className: "mt-3 text-base text-white/85 sm:text-lg", children: copy.bonus.timerHint }),
              /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mt-6 flex items-center justify-center gap-3 sm:mt-7 sm:gap-4", children: [
                /* @__PURE__ */ jsxRuntime.jsx(
                  TimerBox,
                  {
                    value: minutes,
                    label: copy.bonus.timerMinutesLabel
                  }
                ),
                /* @__PURE__ */ jsxRuntime.jsx("span", { className: "mb-6 text-3xl font-bold text-white", children: ":" }),
                /* @__PURE__ */ jsxRuntime.jsx(
                  TimerBox,
                  {
                    value: seconds,
                    label: copy.bonus.timerSecondsLabel
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntime.jsx(
                "div",
                {
                  "aria-hidden": true,
                  className: "mx-auto my-6 h-px w-full max-w-[280px] bg-white/20 sm:my-7"
                }
              ),
              /* @__PURE__ */ jsxRuntime.jsxs("p", { className: "text-lg font-bold leading-snug text-[var(--fp-accent)] sm:text-xl", children: [
                /* @__PURE__ */ jsxRuntime.jsx(
                  lucideReact.Sparkles,
                  {
                    className: "mr-1 inline h-5 w-5 -translate-y-px text-[var(--fp-accent)]",
                    "aria-hidden": true
                  }
                ),
                copy.bonus.offerLine
              ] }),
              /* @__PURE__ */ jsxRuntime.jsx(
                CtaLink,
                {
                  encodedUrl: ctaUrlEncoded,
                  className: "mt-6 block w-full sm:mt-7",
                  "aria-label": copy.bonus.cta,
                  children: /* @__PURE__ */ jsxRuntime.jsx("span", { className: "fp-cta-pulse inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center rounded-xl bg-white px-6 text-lg font-bold text-[var(--fp-primary)] transition-colors hover:bg-[var(--fp-primary-light)] hover:text-[var(--fp-primary-dark)] sm:min-h-[56px]", children: copy.bonus.cta })
                }
              )
            ] })
          ] })
        ] })
      }
    ) })
  ] });
}
var PublicCtx = react.createContext(null);
var InternalCtx = react.createContext(null);
function useFloatingPromo() {
  const ctx = react.useContext(PublicCtx);
  if (!ctx) {
    throw new Error("useFloatingPromo must be used within FloatingPromoProvider");
  }
  return ctx;
}
function useFloatingPromoInternal() {
  const ctx = react.useContext(InternalCtx);
  if (!ctx) {
    throw new Error(
      "useFloatingPromoInternal must be used within FloatingPromoProvider"
    );
  }
  return ctx;
}
function FloatingPromoProvider({ config, children }) {
  const initialDelayMs = config.initialDelayMs ?? 15e3;
  const initialTimerSeconds = config.initialTimerSeconds ?? 60;
  const previewView = config.previewView;
  const [view, setView] = react.useState(previewView ?? "hidden");
  const [secondsLeft, setSecondsLeft] = react.useState(initialTimerSeconds);
  const hasActivatedRef = react.useRef(Boolean(previewView));
  const themeStyle = react.useMemo(() => themeToCssVars(config.theme), [config.theme]);
  const reveal = react.useCallback(() => {
    if (hasActivatedRef.current) return;
    if (typeof document !== "undefined" && document.hidden) return;
    hasActivatedRef.current = true;
    setSecondsLeft(initialTimerSeconds);
    setView("expanded");
  }, [initialTimerSeconds]);
  react.useEffect(() => {
    if (previewView) return;
    const timer = setTimeout(reveal, initialDelayMs);
    return () => clearTimeout(timer);
  }, [reveal, initialDelayMs, previewView]);
  react.useEffect(() => {
    if (view === "hidden" || secondsLeft === 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((current) => {
        if (current <= 1) {
          setView("minimized");
          return 0;
        }
        return current - 1;
      });
    }, 1e3);
    return () => window.clearInterval(id);
  }, [view, secondsLeft]);
  const minimize = () => setView("minimized");
  const expand = () => setView("expanded");
  const publicValue = { view, expand };
  const internalValue = {
    ...publicValue,
    config,
    minimize,
    secondsLeft
  };
  return /* @__PURE__ */ jsxRuntime.jsx(PublicCtx.Provider, { value: publicValue, children: /* @__PURE__ */ jsxRuntime.jsx(InternalCtx.Provider, { value: internalValue, children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "fp-root min-h-0", style: themeStyle, children: [
    children,
    /* @__PURE__ */ jsxRuntime.jsx(BonusPopupModal, {})
  ] }) }) });
}
function BonusGiftButton() {
  const { view, expand, config } = useFloatingPromoInternal();
  if (view !== "minimized") return null;
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "button",
    {
      type: "button",
      "aria-label": config.copy.bonus.ariaExpand,
      onClick: expand,
      className: "fp-cta-pulse relative pointer-events-auto flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center rounded-[18px] bg-gradient-to-br from-[var(--fp-primary)] via-[var(--fp-primary-mid)] to-[var(--fp-primary-dark)] shadow-[0_8px_28px_-8px_rgba(0,0,0,0.35)]",
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Gift, { className: "h-6 w-6 text-white", strokeWidth: 2.25 }),
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[var(--fp-accent)] ring-2 ring-[var(--fp-primary)] motion-safe:animate-pulse motion-reduce:hidden" })
      ]
    }
  );
}
function FloatingPlayCta() {
  const { config } = useFloatingPromoInternal();
  const { copy, ctaUrlEncoded, headingClassName = "" } = config;
  const scrollShowOffset = config.scrollShowOffset ?? 320;
  const [visible, setVisible] = react.useState(false);
  react.useEffect(() => {
    if (scrollShowOffset <= 0) {
      setVisible(true);
      return;
    }
    const onScroll = () => setVisible(window.scrollY > scrollShowOffset);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [scrollShowOffset]);
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: `transition-[opacity,transform] duration-300 motion-reduce:transition-none ${visible ? "pointer-events-auto translate-y-0 scale-100 opacity-100" : "pointer-events-none h-0 w-0 overflow-hidden opacity-0"}`,
      "aria-hidden": !visible,
      children: /* @__PURE__ */ jsxRuntime.jsx(
        CtaLink,
        {
          encodedUrl: ctaUrlEncoded,
          className: "group block",
          "aria-label": copy.floating.ariaLabel,
          children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "relative rounded-2xl bg-gradient-to-r from-[var(--fp-border-start)] via-[var(--fp-primary)] to-[var(--fp-primary-dark)] p-[2px] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.35)] transition-shadow duration-300 group-hover:shadow-[0_16px_48px_-10px_rgba(0,0,0,0.45)]", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              "span",
              {
                "aria-hidden": true,
                className: "absolute -inset-2 rounded-3xl bg-[var(--fp-primary)]/35 blur-lg motion-safe:animate-pulse motion-reduce:hidden"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "fp-cta-pulse relative flex min-h-[52px] items-center gap-2.5 overflow-hidden rounded-[14px] border border-white/15 bg-gradient-to-br from-[var(--fp-primary)] via-[var(--fp-primary-mid)] to-[var(--fp-primary-dark)] px-3 py-2.5 pr-4 text-white sm:min-h-[56px] sm:gap-3 sm:px-3.5 sm:pr-5", children: [
              /* @__PURE__ */ jsxRuntime.jsx(
                "span",
                {
                  "aria-hidden": true,
                  className: "pointer-events-none absolute inset-0 rounded-[14px] bg-[linear-gradient(105deg,transparent_35%,rgba(255,255,255,0.2)_50%,transparent_65%)] opacity-60"
                }
              ),
              /* @__PURE__ */ jsxRuntime.jsx("span", { className: "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-inset ring-white/25 backdrop-blur-sm sm:h-11 sm:w-11", children: /* @__PURE__ */ jsxRuntime.jsx(
                lucideReact.Play,
                {
                  className: "h-5 w-5 fill-white text-white drop-shadow-sm",
                  strokeWidth: 0,
                  "aria-hidden": true
                }
              ) }),
              /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "relative flex min-w-0 flex-col items-start leading-none", children: [
                /* @__PURE__ */ jsxRuntime.jsx(
                  "span",
                  {
                    className: `${headingClassName} text-lg font-black uppercase tracking-[0.12em] sm:text-xl`,
                    children: copy.floating.label
                  }
                ),
                copy.floating.subline ? /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "mt-0.5 hidden items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75 sm:flex", children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    lucideReact.Sparkles,
                    {
                      className: "h-3 w-3 text-[var(--fp-accent)]",
                      "aria-hidden": true
                    }
                  ),
                  copy.floating.subline
                ] }) : null
              ] })
            ] })
          ] })
        }
      )
    }
  );
}
function FloatingPromoStack({ className = "" }) {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      className: `pointer-events-none fixed right-3 z-50 flex flex-col items-end gap-3 sm:right-5 ${className}`.trim(),
      style: { bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" },
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(BonusGiftButton, {}),
        /* @__PURE__ */ jsxRuntime.jsx(FloatingPlayCta, {})
      ]
    }
  );
}

exports.BonusGiftButton = BonusGiftButton;
exports.FloatingPlayCta = FloatingPlayCta;
exports.FloatingPromoProvider = FloatingPromoProvider;
exports.FloatingPromoStack = FloatingPromoStack;
exports.themeToCssVars = themeToCssVars;
exports.useFloatingPromo = useFloatingPromo;
//# sourceMappingURL=index.cjs.map
//# sourceMappingURL=index.cjs.map