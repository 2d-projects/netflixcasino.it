"use client";

import type { KeyboardEvent, ReactNode } from "react";

type Props = {
  encodedUrl: string;
  children: ReactNode;
  className?: string;
  openInNewTab?: boolean;
  "aria-label"?: string;
};

export default function EncodedCtaButton({
  encodedUrl,
  children,
  className = "",
  openInNewTab = true,
  "aria-label": ariaLabel = "Open offer",
}: Props) {
  const handleClick = () => {
    try {
      const decoded = atob(encodedUrl);
      if (decoded && typeof window !== "undefined") {
        if (openInNewTab) {
          window.open(decoded, "_blank", "noopener,noreferrer");
        } else {
          window.location.href = decoded;
        }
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
      onClick={handleClick}
      className={`cursor-pointer bg-transparent outline-none focus-visible:outline-none ${className}`.trim()}
      role="button"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={ariaLabel}
    >
      {children}
    </div>
  );
}

