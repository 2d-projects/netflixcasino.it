import type { ButtonHTMLAttributes, ReactNode } from "react";
import { btnCtaPulseClass } from "@/lib/buttonStyles";

const sizeClasses = {
  xs: "text-xs min-h-[28px] px-2 py-1",
  sm: "text-xs min-h-[32px] px-3 py-1.5",
  md: "text-sm min-h-[44px] px-5 py-2",
  lg: "text-sm min-h-[52px] px-6 py-3",
  xl: "text-base min-h-[56px] px-8 py-3.5",
  "2xl":
    "max-w-full text-center text-sm leading-tight whitespace-normal [text-wrap:balance] min-h-[52px] px-4 py-3 sm:min-h-[60px] sm:px-10 sm:py-4 sm:text-base",
} as const;

const widthClasses = {
  auto: "w-auto",
  full: "w-full",
  fit: "w-fit",
} as const;

type ButtonSize = keyof typeof sizeClasses;
type ButtonWidth = keyof typeof widthClasses;

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  className?: string;
  size?: ButtonSize;
  width?: ButtonWidth;
  variant?: "solid" | "glow" | "outline";
};

export default function Button({
  children,
  className = "",
  size = "md",
  width = "auto",
  variant = "solid",
  ...props
}: Props) {
  const variantClasses =
    variant === "glow"
      ? "btn-primary-glow rounded-[var(--radius-btn)]"
      : variant === "outline"
        ? "rounded-[var(--radius-btn)] border-2 border-[var(--color-border-strong)] bg-transparent text-[var(--color-text-primary)] hover:bg-[var(--color-brand-primary-light)]"
        : "rounded-[var(--radius-btn)] bg-[var(--color-brand-primary)] text-white hover:bg-[var(--color-brand-primary-dark)]";

  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center font-bold cursor-pointer ${variantClasses} ${variant !== "outline" ? btnCtaPulseClass : ""} ${sizeClasses[size] ?? sizeClasses.md} ${widthClasses[width] ?? widthClasses.auto} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
