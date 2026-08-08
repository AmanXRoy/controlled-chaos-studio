import { useGsapScope, splitWords } from "@/lib/motion";

export function Hero() {
  const scope = useGsapScope<HTMLElement>((el, g) => {
    const tl = g.timeline({ defaults: { ease: "expo.out" } });
    const q = g.utils.selector(el);

    tl.from(q("[data-anim='grid']"), { opacity: 0, scale: 1.15, duration: 1.4 })
      .from(q("[data-anim='name-1']"), { xPercent: -110, opacity: 0, duration: 1.2 }, 0.15)
      .from(q("[data-anim='name-2']"), { xPercent: 110, opacity: 0, duration: 1.2 }, 0.28)
      .from(q("[data-anim='big']"), { scale: 0.7, opacity: 0, duration: 1.1, stagger: 0.08 }, 0.5)
      .from(
        q("[data-anim='shift']") as HTMLElement[],
        { yPercent: 120, opacity: 0, duration: 1 },
        0.75,
      )
      .from(q("[data-anim='meta']"), { opacity: 0, y: 14, duration: 0.7, stagger: 0.07 }, 0.9)
      .from(q("[data-anim='bar']"), { scaleX: 0, transformOrigin: "left", duration: 1 }, 0.6)
      .from(q("[data-anim='scroll']"), { opacity: 0, y: -10, duration: 0.6 }, 1.2);

    q("[data-split]").forEach((node) => {
      const words = splitWords(node as HTMLElement);
      tl.from(words, { yPercent: 110, duration: 0.9, stagger: 0.04 }, 0.85);
    });

    g.to(q("[data-anim='scroll-line']"), {
      scaleY: 0.2,
      transformOrigin: "top",
      repeat: -1,
      yoyo: true,
      duration: 1.1,
      ease: "power2.inOut",
    });
  });

  return (
    <section
      ref={scope}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-20 pb-6"
    >
      <div data-anim="grid" className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 hidden size-[46vw] -translate-x-1/2 -translate-y-1/2 rounded-full border border-border lg:block" />

      <div className="relative px-5 sm:px-8 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <p data-anim="meta" className="label">
            PORTFOLIO / 2026
          </p>
          <p data-anim="meta" className="label">
            LAT 22.57 / LON 88.36
          </p>
          <p data-anim="meta" className="label text-acid">
            ● OPEN TO WORK
          </p>
        </div>
        <div data-anim="bar" className="mt-4 h-px w-full bg-border" />
      </div>

      <div className="relative px-5 sm:px-8 md:px-10">
        <h1 className="display text-[22vw] leading-[0.78] sm:text-[19vw] lg:text-[15vw]">
          <span data-anim="name-1" className="block">
            AMN
          </span>
          <span data-anim="name-2" className="block pl-[12vw] outline-type lg:pl-[22vw]">
            ROY
          </span>
        </h1>

        <div className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="display text-[10vw] leading-[0.85] sm:text-[7.5vw] lg:text-[5vw]">
              <span data-anim="big" className="block">
                FRONTEND
              </span>
              <span data-anim="big" className="block">
                ENGINEER
              </span>
              <span className="mt-1 block overflow-hidden">
                <span data-anim="shift" className="block text-acid">
                  → FULL STACK
                </span>
              </span>
            </p>
          </div>

          <div className="lg:col-span-5 lg:pb-3">
            <p className="label mb-3">BASED IN INDIA</p>
            <p
              data-split
              className="max-w-sm font-mono text-xs leading-relaxed text-muted-foreground sm:text-sm"
            >
              Angular-deep frontend engineer building product surfaces that survive real users. Now
              extending into full stack systems and applied AI.
            </p>
            <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-border pt-4">
              {[
                ["EXP", "4Y+"],
                ["FOCUS", "PRODUCT"],
                ["STACK", "TS/NODE"],
              ].map(([k, v]) => (
                <div key={k} data-anim="meta">
                  <dt className="label">{k}</dt>
                  <dd className="mt-1 font-mono text-sm">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="relative flex items-end justify-between px-5 sm:px-8 md:px-10">
        <a
          href="#about"
          data-anim="scroll"
          data-cursor="SCROLL"
          className="label group flex items-center gap-3 hover:!text-acid"
        >
          <span
            data-anim="scroll-line"
            className="block h-10 w-px bg-acid group-hover:bg-paper"
            aria-hidden
          />
          SCROLL TO EXPLORE
        </a>
        <p data-anim="meta" className="label hidden sm:block">
          SECTION 00 / HERO
        </p>
      </div>
    </section>
  );
}
