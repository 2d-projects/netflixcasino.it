import { orbitron } from "@/lib/fonts";

type BrandWordmarkProps = {
  variant?: "header" | "footer";
  className?: string;
};

export default function BrandWordmark({
  variant = "header",
  className = "",
}: BrandWordmarkProps) {
  const scale =
    variant === "header"
      ? "text-sm sm:text-base md:text-lg"
      : "text-base sm:text-lg";

  const isFooter = variant === "footer";

  return (
    <span
      className={`inline-flex min-w-0 flex-col items-start gap-0 leading-none ${orbitron.className} ${scale} ${className}`.trim()}
    >
      <span
        className={`inline-block shrink-0 font-black uppercase tracking-[0.12em] ${
          isFooter ? "text-white" : "text-white"
        }`}
      >
        Netflix
      </span>
      <span
        className={`shrink-0 font-bold uppercase tracking-[0.28em] ${
          isFooter ? "text-[var(--color-brand-primary)]" : "text-[var(--color-brand-primary)]"
        }`}
      >
        Casino
      </span>
    </span>
  );
}
