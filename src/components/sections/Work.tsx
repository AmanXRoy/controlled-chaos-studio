import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { useGsapScope, isDesktop } from "@/lib/motion";

export function Work() {
  const scope = useGsapScope<HTMLElement>((el, g) => {
    const track = el.querySelector<HTMLElement>("[data-track]");
    if (!track) return;

    if (isDesktop()) {
      const distance = () => track.scrollWidth - window.innerWidth;
      const horizontal = g.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      track.querySelectorAll<HTMLElement>("[data-media] img").forEach((img) => {
        g.fromTo(
          img,
          { scale: 1.25, xPercent: -6 },
          {
            scale: 1,
            xPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: img.closest("[data-card]") as HTMLElement,
              containerAnimation: horizontal,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        );
      });
    } else {
      g.utils.toArray<HTMLElement>(track.querySelectorAll("[data-card]")).forEach((card) => {
        g.from(card, {
          y: 60,
          opacity: 0,
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: { trigger: card, start: "top 88%" },
        });
      });
    }
  });

  return (
    <section
      ref={scope}
      id="work"
      className="relative overflow-hidden border-t border-border lg:h-[100svh]"
    >
      <div className="flex items-baseline justify-between gap-4 px-5 pt-10 sm:px-8 md:px-10 lg:absolute lg:top-0 lg:z-10 lg:w-full">
        <div className="flex items-baseline gap-4">
          <span className="display text-acid text-[9vw] leading-none lg:text-[4vw]">04</span>
          <span className="label">SELECTED WORK</span>
        </div>
        <span className="label hidden sm:block">DRAG-FREE / SCROLL DRIVEN →</span>
      </div>

      <div
        data-track
        className="mt-10 flex flex-col gap-14 px-5 sm:px-8 md:px-10 lg:mt-0 lg:h-full lg:w-max lg:flex-row lg:items-center lg:gap-0 lg:px-0 lg:pt-24"
      >
        {projects.map((p) => (
          <article
            key={p.slug}
            data-card
            className="group relative lg:h-[62vh] lg:w-[68vw] lg:shrink-0 lg:border-r lg:border-border lg:px-10 xl:w-[56vw]"
          >
            <Link
              to="/work/$slug"
              params={{ slug: p.slug }}
              data-cursor="CASE STUDY"
              className="block h-full focus-visible:outline-offset-8"
            >
              <div className="flex items-end justify-between border-b border-border pb-3">
                <span className="display text-[16vw] leading-none lg:text-[7vw]">{p.num}</span>
                <span className="label text-right">
                  {p.category}
                  <br />
                  {p.year}
                </span>
              </div>

              <div
                data-media
                className="relative mt-4 aspect-16/10 overflow-hidden border border-border lg:h-[30vh] lg:aspect-auto"
              >
                <img
                  src={p.image}
                  alt={`${p.title} — ${p.category} case study visual`}
                  width={1600}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
                />
                {/* <span className="absolute right-3 bottom-3 flex items-center gap-2 border border-paper bg-background/80 px-2 py-1 font-mono text-[10px] tracking-widest uppercase">
                  VIEW <ArrowUpRight className="size-3 text-acid" aria-hidden />
                </span> */}
              </div>

              <div className="mt-5 lg:flex lg:items-start lg:justify-between lg:gap-10">
                <div>
                  <h3 className="display text-[11vw] leading-[0.9] transition-colors group-hover:text-acid lg:text-[4vw]">
                    {p.title}
                  </h3>
                  <p className="label mt-2">{p.role}</p>
                </div>
                <div className="mt-4 max-w-sm lg:mt-1">
                  <p className="font-mono text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {p.blurb}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.stack.map((t) => (
                      <span
                        key={t}
                        className="border border-border px-2 py-1 font-mono text-[10px] tracking-widest uppercase"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
