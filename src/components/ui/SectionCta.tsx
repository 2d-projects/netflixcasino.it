import siteData from "@/data/siteData";
import Button from "@/components/ui/Button";
import EncodedCtaButton from "@/components/ui/EncodedCtaButton";

type ButtonSize = "md" | "lg" | "xl";

type Props = {
  label: string;
  className?: string;
  size?: ButtonSize;
  "aria-label"?: string;
};

export default function SectionCta({
  label,
  className = "mt-8",
  size = "lg",
  "aria-label": ariaLabel,
}: Props) {
  return (
    <div className={`flex justify-center ${className}`}>
      <EncodedCtaButton
        encodedUrl={siteData.primaryCtaUrlEncoded}
        aria-label={ariaLabel ?? label}
      >
        <Button size={size} variant="glow" className="px-8">
          {label}
        </Button>
      </EncodedCtaButton>
    </div>
  );
}
