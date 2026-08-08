import { SectionHead } from "@/components/SectionHead";
import { useGsapScope } from "@/lib/motion";

type Entry = {
  year: string;
  role: string;
  org: string;
  stack: string[];
  duties: string[];
  win: string;
};

const ENTRIES: Entry[] = [
  {
    year: "2025",
    role: "Frontend Engineer — AI Surfaces",
    org: "Health Product Team",
    stack: ["Angular", "TypeScript", "Node.js", "LLM APIs"],
    duties: [
      "Owned the clinician-facing triage console end to end",
      "Built the streaming layer binding model output to app state",
      "Defined structured output contracts with the ML team",
    ],
    win: "Cut time-to-decision by 41% across 1.2k weekly cases.",
  },
  {
    year: "2024",
    role: "Senior Frontend Engineer",
    org: "Enterprise Healthcare Platform",
    stack: ["Angular", "RxJS", "REST APIs", "AWS"],
    duties: [
      "Rebuilt the records data layer around cursor pagination",
      "Introduced an offline-tolerant optimistic write queue",
      "Led performance budgets and bundle governance",
    ],
    win: "List load 8.1s → 0.6s; retired the paper fallback process.",
  },
  {
    year: "2023",
    role: "Frontend Engineer / Design Systems",
    org: "Multi-team Product Org",
    stack: ["Angular", "React", "Tokens", "CI"],
    duties: [
      "Built a single token pipeline for two frameworks",
      "Shipped shared a11y test suites gating every merge",
      "Onboarded eleven product teams onto shared primitives",
    ],
    win: "72% fewer duplicate components, zero shipped a11y regressions.",
  },
  {
    year: "2022",
    role: "Frontend Developer",
    org: "Product Studio",
    stack: ["JavaScript", "Angular", "Git"],
    duties: [
      "Delivered client dashboards and internal tooling",
      "Converted design files into production component libraries",
      "Set up review culture and branch conventions",
    ],
    win: "First production design system adopted by three clients.",
  },
];

export function Experience() {
  const scope = useGsapScope<HTMLElement>((el, g) => {
    const q = g.utils.selector(el);

    g.fromTo(
      q("[data-anim='spine']"),
      { scaleY: 0 },
      {
        scaleY: 1,
        transformOrigin: "top",
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 65%", end: "bottom 75%", scrub: 0.6 },
      },
    );

    q("[data-entry]").forEach((row) => {
      const el2 = row as HTMLElement;
      const tl = g.timeline({
        scrollTrigger: { trigger: el2, start: "top 82%" },
        defaults: { ease: "expo.out" },
      });
      tl.from(el2.querySelector("[data-year]"), { xPercent: -30, opacity: 0, duration: 1 })
        .from(el2.querySelector("[data-card]"), { y: 60, opacity: 0, duration: 1 }, 0.1)
        .from(el2.querySelectorAll("[data-tech]"), { opacity: 0, y: 12, stagger: 0.06 }, 0.35)
        .from(el2.querySelector("[data-dot]"), { scale: 0, duration: 0.5 }, 0.2);
    });
  });

  return (
    <section ref={scope} className="relative border-t border-border py-20 lg:py-32">
      <SectionHead index="03" title="EXPERIENCE" meta="TIMELINE / 2022 — 2025" />

      <div className="relative px-5 sm:px-8 md:px-10">
        <div
          data-anim="spine"
          className="absolute top-0 bottom-0 left-5 w-px bg-acid sm:left-8 md:left-10 lg:left-1/2"
          aria-hidden
        />

        <ol className="space-y-16 lg:space-y-28">
          {ENTRIES.map((e, i) => (
            <li
              key={e.year}
              data-entry
              className={`relative pl-8 lg:grid lg:grid-cols-2 lg:gap-14 lg:pl-0 ${
                i % 2 === 0 ? "" : "lg:[&>*:first-child]:order-2"
              }`}
            >
              <div
                data-dot
                className="absolute top-3 left-0 size-3 -translate-x-[5px] bg-acid lg:left-1/2"
                aria-hidden
              />

              <div className={i % 2 === 0 ? "lg:text-right lg:pr-14" : "lg:pl-14"}>
                <span
                  data-year
                  className="display block text-[18vw] leading-none text-acid lg:text-[9vw]"
                >
                  {e.year}
                </span>
                <span className="label mt-2 block">{e.org}</span>
              </div>

              <div
                data-card
                className={`mt-4 border-l-2 border-paper pl-5 lg:mt-3 ${
                  i % 2 === 0 ? "lg:pl-8" : "lg:pr-8 lg:pl-8"
                }`}
              >
                <h3 className="display text-[6.5vw] leading-[0.95] lg:text-[2.2vw]">{e.role}</h3>
                <ul className="mt-5 space-y-2 font-mono text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {e.duties.map((d) => (
                    <li key={d} className="flex gap-3">
                      <span className="text-acid">/</span>
                      {d}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-border pt-4 font-mono text-xs tracking-wide uppercase sm:text-sm">
                  <span className="text-acid">KEY WIN — </span>
                  {e.win}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {e.stack.map((t) => (
                    <span
                      key={t}
                      data-tech
                      className="border border-border px-2 py-1 font-mono text-[10px] tracking-widest uppercase"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
