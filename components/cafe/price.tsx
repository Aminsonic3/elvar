import { formatPrice } from "@/lib/cafe-format";

export function Price({
  value,
  className,
  suffix = false,
}: {
  value: number;
  className?: string;
  suffix?: boolean;
}) {
  return (
    <span className={className}>
      {formatPrice(value)}
      {suffix ? (
        <span className="cafe-mono-fa ms-1 align-middle text-[0.62em] text-[var(--cafe-muted)]">
          تومان
        </span>
      ) : null}
    </span>
  );
}
