interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  title = "Unable to load data",
  message,
  onRetry,
  className = "",
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={`flex flex-col items-start gap-3 rounded-[4px] border border-negative/50 bg-[#231513] p-4 md:p-5 ${className}`}
    >
      <div className="grid gap-1">
        <h3 className="font-display text-[18px] text-negative">{title}</h3>
        <p className="m-0 text-[13px] text-ivory/90">{message}</p>
      </div>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex min-h-[38px] cursor-pointer items-center rounded-[4px] border border-control-border bg-control px-3.5 text-[13px] font-medium text-ivory transition-colors hover:border-gold hover:text-gold"
        >
          Try again
        </button>
      ) : null}
    </div>
  );
}
