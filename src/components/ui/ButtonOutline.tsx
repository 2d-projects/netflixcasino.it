import type { ButtonHTMLAttributes, ReactNode } from "react";
import { btnCtaPulseClass } from "@/lib/buttonStyles";

const sizeClasses = {
  sm: "text-xs min-h-[32px] px-3 py-1.5",
  md: "text-base min-h-[42px] px-4 py-2",
  lg: "text-base min-h-[52px] px-6 py-3",
} as const;

const widthClasses = {
  auto: "w-auto",
  full: "w-full",
  fit: "w-fit",
} as const;

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  className?: string;
  size?: keyof typeof sizeClasses;
  width?: keyof typeof widthClasses;
  active?: boolean;
};

export default function ButtonOutline({
  children,
  className = "",
  size = "md",
  width = "auto",
  active = false,
  ...props
}: Props) {
  const activeClasses = active
    ? "bg-[var(--color-brand-primary)] text-white border-[var(--color-border-strong)]"
    : "bg-transparent text-white border-[var(--color-border)] hover:bg-[var(--color-brand-primary-light)] hover:border-[var(--color-border-strong)]";

  return (
    <button
      type="button"
      className={`flex items-center justify-center rounded-[var(--radius-btn)] border-2 font-bold cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-primary)] ${active ? btnCtaPulseClass : ""} ${activeClasses} ${sizeClasses[size]} ${widthClasses[width] ?? widthClasses.auto} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
