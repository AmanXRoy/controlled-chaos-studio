import { SectionHead } from "@/components/SectionHead";
import { useGsapScope } from "@/lib/motion";

const AREAS = [
  { name: "AI", pct: 62, note: "RAG PIPELINES / LLM UX / EVALS" },
  { name: "FULL STACK", pct: 74, note: "NODE SERVICES / DATA MODELLING" },
  { name: "DEVOPS", pct: 48, note: "DOCKER / CI / OBSERVABILITY" },
  { name: "SYSTEM DESIGN", pct: 55, note: "QUEUES / CACHING / TRADEOFFS" },
];

export function Exploring() {
  const scope = useGsapScope<HTMLElement>((el, g) => {
    const q = g.utils.selector(el);
    q("[data-row]").forEach((row) => {
      const node = row as HTMLElement;
      const bar = node.querySelector("[data-bar]");
      const val = node.querySelector<HTMLElement>("[data-val]");
      const target = Number(node.dataset["pct"] ?? 0);
      const tl = g.timeline({ scrollTrigger: { trigger: node, start: "top 85%" } });
      tl.from(node.querySelector("[data-name]"), {
        yPercent: 100,
        opacity: 0,
        duration: 0.9,
        ease: "expo.out",
      })
        .fromTo(bar, { scaleX: 0 }, { scaleX: target / 100, duration: 1.3, ease: "expo.out" }, 0.1)
        .to(
          { v: 0 },
          {
            v: target,
            duration: 1.3,
            ease: "expo.out",
            onUpdate() {
              const t = this.targets()[0] as { v: number };
              if (val) val.textContent = `${Math.round(t.v)}%`;
            },
          },
          0.1,
        );
    });
  });

  return (
    <section ref={scope} className="relative border-t border-border py-20 lg:py-32">
      <SectionHead index="05" title="CURRENTLY EXPLORING" meta="IN PROGRESS / LIVE" />

      <div className="px-5 sm:px-8 md:px-10">
        <ul>
          {AREAS.map((a) => (
            <li
              key={a.name}
              data-row
              data-pct={a.pct}
              className="border-t border-border py-6 lg:py-8"
            >
              <div className="flex items-end justify-between gap-6">
                <div className="overflow-hidden">
                  <h3 data-name className="display text-[12vw] leading-[0.9] lg:text-[5.5vw]">
                    {a.name}
                  </h3>
                </div>
                <div className="text-right">
                  <span data-val className="display block text-acid text-[8vw] lg:text-[3vw]">
                    0%
                  </span>
                  <span className="label">{a.note}</span>
                </div>
              </div>
              <div className="mt-5 h-2 w-full bg-muted">
                <div data-bar className="h-full origin-left bg-acid" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
