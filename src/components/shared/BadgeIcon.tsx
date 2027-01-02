interface BadgeIconProps {
  icon: string;
  label: string;
  className?: string;
}

function renderIconPath(icon: string) {
  switch (icon) {
    case "shield":
      return (
        <path
          d="M8 1.75L2.75 3.9v3.75c0 3.35 2.24 6.22 5.25 7.1 3.01-.88 5.25-3.75 5.25-7.1V3.9L8 1.75z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
      );
    case "star":
      return (
        <path
          d="M8 2l1.82 3.68 4.06.59-2.94 2.86.69 4.05L8 11.27l-3.63 1.91.69-4.05-2.94-2.86 4.06-.59L8 2z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      );
    case "bolt":
      return (
        <path
          d="M9.1 1.75L3.5 8.85h4.2l-.8 5.4 5.6-7.1H8.3l.8-5.4z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
      );
    case "flag":
      return (
        <path
          d="M3.5 14V2.5m0 0h7.75l-1.5 3.25 1.5 3.25H3.5"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    case "flame":
      return (
        <path
          d="M8.3 1.75c.3 2.15-.9 3.4-1.75 4.4C5.7 7.15 5 8.2 5 9.6a3 3 0 006 0c0-1.6-.9-2.9-1.7-3.9m-1.05 5.8a1.25 1.25 0 01-1.25-1.25c0-.65.4-1.15.95-1.65.4.55 1.1 1.05 1.1 1.75 0 .6-.35 1.15-.8 1.15z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    case "compass":
      return (
        <>
          <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.3" />
          <path
            d="M10.4 5.6L9 9l-3.4 1.4L7 7l3.4-1.4z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </>
      );
    case "trend":
      return (
        <path
          d="M2.25 11.5L6.2 7.55l2.6 2.6 4.95-4.95m0 0H10.5m3.25 0v3.25"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    case "sword":
      return (
        <path
          d="M12.75 3.25L6.4 9.6m-2.9 2.9l1.9-1.9m-1-2.6l3.6 3.6m1.5-5.1L13 3l-3.5.5"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    case "crown":
      return (
        <path
          d="M2.25 11.5L3.4 4.75l3.05 2.75L8 3.75l1.55 3.75 3.05-2.75 1.15 6.75H2.25z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      );
    default:
      return (
        <circle cx="8" cy="8" r="4.5" stroke="currentColor" strokeWidth="1.35" />
      );
  }
}

export function BadgeIcon({ icon, label, className = "" }: BadgeIconProps) {
  return (
    <span
      title={label}
      aria-label={label}
      className={`inline-flex h-[24px] w-[24px] items-center justify-center rounded-[2px] border border-control-border bg-obsidian text-gold ${className}`}
    >
      <svg
        width="13"
        height="13"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        {renderIconPath(icon)}
      </svg>
    </span>
  );
}
