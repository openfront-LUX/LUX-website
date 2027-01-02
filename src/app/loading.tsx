export default function Loading() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading page content"
      className="lux-shell space-y-6 py-8 md:py-10"
    >
      <div className="space-y-2">
        <div className="h-4 w-24 animate-pulse rounded-[4px] bg-[#201E19]" />
        <div className="h-8 w-56 animate-pulse rounded-[4px] bg-[#201E19]" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-24 animate-pulse rounded-[4px] border border-[#332F26] bg-[#141310]"
          />
        ))}
      </div>
      <div className="h-72 animate-pulse rounded-[4px] border border-[#332F26] bg-[#141310]" />
    </section>
  );
}
