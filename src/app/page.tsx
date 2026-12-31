import { HeroActions } from "@/components/home/HeroActions";

export default function HomePage() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="flex min-h-[calc(100dvh-var(--header-height-mobile)-3rem)] flex-col items-center justify-center overflow-x-clip bg-obsidian px-2 py-8 md:min-h-[calc(100dvh-var(--header-height-desktop)-5rem)] md:py-12"
    >
      <h1 id="home-hero-heading" className="sr-only">
        LUX — OpenFront Clan
      </h1>

      <div className="relative flex w-full max-w-[480px] flex-col items-center justify-center">
        <div className="relative flex w-full items-center justify-center">
          <div
            aria-hidden="true"
            className="lux-hero-glow pointer-events-none absolute -inset-10 sm:-inset-14 md:-inset-16"
          />
          <img
            src="/images/lux.png"
            alt="LUX crest and wordmark"
            width={661}
            height={787}
            decoding="async"
            fetchPriority="high"
            className="lux-hero-logo relative aspect-[661/787] h-auto w-[210px] max-w-full mix-blend-screen select-none sm:w-[250px] md:w-[290px] lg:w-[320px]"
          />
        </div>

        <div className="relative mt-4 flex w-full justify-center md:mt-5">
          <HeroActions />
        </div>
      </div>
    </section>
  );
}
