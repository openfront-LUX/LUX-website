import Link from "next/link";

export default function NotFound() {
  return (
    <section className="lux-shell flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <div className="w-full max-w-md rounded-[4px] border border-[#332F26] bg-[#141310] p-6 md:p-8">
        <p className="text-[12px] font-semibold tracking-widest text-[#DBB664] uppercase">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-2xl text-[#F2EDE0] md:text-3xl">
          Territory Not Found
        </h1>
        <p className="mt-2 text-sm text-[#B4AD9E]">
          This route does not exist on the [LUX] clan map or has been moved.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-[#DBB664] bg-[#DBB664] px-5 text-[13px] font-bold text-[#181204] transition-colors hover:bg-[#F3DC9A]"
          >
            Return Home
          </Link>
          <Link
            href="/overview"
            className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-[#433C2B] bg-[#201E19] px-5 text-[13px] font-medium text-[#F2EDE0] transition-colors hover:border-[#DBB664] hover:text-[#DBB664]"
          >
            Clan Overview
          </Link>
        </div>
      </div>
    </section>
  );
}
