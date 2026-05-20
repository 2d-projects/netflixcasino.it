"use client";

import type { KeyboardEvent, ReactNode } from "react";

type Props = {
  encodedUrl: string;
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
};

export function CtaLink({
  encodedUrl,
  children,
  className = "",
  "aria-label": ariaLabel = "Open offer",
}: Props) {
  const handleClick = () => {
    try {
      const decoded = atob(encodedUrl);
      if (decoded && typeof window !== "undefined") {
        window.open(decoded, "_blank", "noopener,noreferrer");
      }
    } catch {
      // ignore invalid encoding
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleClick();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      aria-label={ariaLabel}
      className={`cursor-pointer bg-transparent outline-none focus-visible:outline-none ${className}`.trim()}
    >
      {children}
    </div>
  );
}
