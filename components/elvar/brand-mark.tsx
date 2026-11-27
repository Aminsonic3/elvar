import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
  signature?: string;
  size?: "sm" | "md" | "lg";
  as?: "div" | "span";
};

const sizeClass = {
  sm: "text-[1.35rem] tracking-[0.34em]",
  md: "text-[1.6rem] tracking-[0.32em]",
  lg: "text-[3rem] tracking-[0.22em]",
} as const;

export function BrandMark({
  className,
  signature,
  size = "md",
  as: Tag = "span",
}: BrandMarkProps) {
  return (
    <Tag className={cn("elvar-brand-mark", className)}>
      <span
        dir="ltr"
        className={cn("elvar-brand-word", sizeClass[size])}
        aria-label="ÉLVAR"
      >
        ÉLVAR
      </span>
      {signature ? (
        <span className="elvar-brand-signature">{signature}</span>
      ) : null}
    </Tag>
  );
}
