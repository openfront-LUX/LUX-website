import { formatSigned } from "@/lib/format";

interface DeltaProps {
  value: number;
  suffix?: string;
  className?: string;
}

export function Delta({ value, suffix = "", className = "" }: DeltaProps) {
  const tone =
    value > 0
      ? "text-positive"
      : value < 0
        ? "text-negative"
        : "text-secondary";

  return (
    <span className={`font-medium tabular-nums ${tone} ${className}`}>
      {formatSigned(value)}
      {suffix ? ` ${suffix}` : ""}
    </span>
  );
}
