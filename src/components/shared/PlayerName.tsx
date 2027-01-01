"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { MouseEvent } from "react";
import type { PlayerRef } from "@/lib/types";
import { rememberPlayerTrigger } from "./playerFocusRegistry";

interface PlayerNameProps {
  player: PlayerRef;
  className?: string;
}

export function PlayerName({ player, className = "" }: PlayerNameProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    rememberPlayerTrigger(event.currentTarget);
    const params = new URLSearchParams(searchParams.toString());
    params.set("player", player.id);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`cursor-pointer border-0 bg-transparent p-0 text-left font-medium text-ivory underline decoration-separator decoration-1 underline-offset-4 transition-colors hover:text-gold hover:decoration-gold ${className}`}
    >
      {player.name}
    </button>
  );
}
