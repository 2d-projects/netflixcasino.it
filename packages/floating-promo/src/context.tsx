"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { FloatingPromoConfig } from "./types";
import { BonusPopupModal } from "./BonusPopupModal";
import { themeToCssVars } from "./theme";

type View = "hidden" | "expanded" | "minimized";

type PublicContext = {
  view: View;
  expand: () => void;
};

type InternalContext = PublicContext & {
  config: FloatingPromoConfig;
  minimize: () => void;
  secondsLeft: number;
};

const PublicCtx = createContext<PublicContext | null>(null);
const InternalCtx = createContext<InternalContext | null>(null);

export function useFloatingPromo() {
  const ctx = useContext(PublicCtx);
  if (!ctx) {
    throw new Error("useFloatingPromo must be used within FloatingPromoProvider");
  }
  return ctx;
}

export function useFloatingPromoInternal() {
  const ctx = useContext(InternalCtx);
  if (!ctx) {
    throw new Error(
      "useFloatingPromoInternal must be used within FloatingPromoProvider",
    );
  }
  return ctx;
}

type ProviderProps = {
  config: FloatingPromoConfig;
  children: ReactNode;
};

export function FloatingPromoProvider({ config, children }: ProviderProps) {
  const initialDelayMs = config.initialDelayMs ?? 15_000;
  const initialTimerSeconds = config.initialTimerSeconds ?? 60;
  const previewView = config.previewView;

  const [view, setView] = useState<View>(previewView ?? "hidden");
  const [secondsLeft, setSecondsLeft] = useState(initialTimerSeconds);
  const hasActivatedRef = useRef(Boolean(previewView));

  const themeStyle = useMemo(() => themeToCssVars(config.theme), [config.theme]);

  const reveal = useCallback(() => {
    if (hasActivatedRef.current) return;
    if (typeof document !== "undefined" && document.hidden) return;

    hasActivatedRef.current = true;
    setSecondsLeft(initialTimerSeconds);
    setView("expanded");
  }, [initialTimerSeconds]);

  useEffect(() => {
    if (previewView) return;
    const timer = setTimeout(reveal, initialDelayMs);
    return () => clearTimeout(timer);
  }, [reveal, initialDelayMs, previewView]);

  useEffect(() => {
    if (view === "hidden" || secondsLeft === 0) return;

    const id = window.setInterval(() => {
      setSecondsLeft((current) => {
        if (current <= 1) {
          setView("minimized");
          return 0;
        }
        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [view, secondsLeft]);

  const minimize = () => setView("minimized");
  const expand = () => setView("expanded");

  const publicValue: PublicContext = { view, expand };
  const internalValue: InternalContext = {
    ...publicValue,
    config,
    minimize,
    secondsLeft,
  };

  return (
    <PublicCtx.Provider value={publicValue}>
      <InternalCtx.Provider value={internalValue}>
        <div className="fp-root min-h-0" style={themeStyle}>
          {children}
          <BonusPopupModal />
        </div>
      </InternalCtx.Provider>
    </PublicCtx.Provider>
  );
}
