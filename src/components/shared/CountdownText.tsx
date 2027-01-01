"use client";

import { useEffect, useState } from "react";
import { formatCountdown } from "@/lib/format";

interface CountdownTextProps {
  targetIso: string;
  className?: string;
}

export function CountdownText({
  targetIso,
  className = "",
}: CountdownTextProps) {
  const [label, setLabel] = useState<string>("—");

  useEffect(() => {
    const update = () => setLabel(formatCountdown(targetIso, Date.now()));
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, [targetIso]);

  return <span className={`tabular-nums ${className}`}>{label}</span>;
}
