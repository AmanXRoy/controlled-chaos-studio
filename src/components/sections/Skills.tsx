import { useState } from "react";
import { SectionHead } from "@/components/SectionHead";
import { useGsapScope, revealOnScroll } from "@/lib/motion";

type Node = {
  name: string;
  x: number;
  y: number;
  meta: string;
  level: string;
  related: string[];
};

const NODES: Node[] = [
  { name: "Angular", x: 18, y: 16, meta: "4 YRS / PRIMARY", level: "EXPERT", related: ["TypeScript", "REST APIs", "Node.js"] },
  { name: "TypeScript", x: 50, y: 8, meta: "STRICT MODE ALWAYS", level: "EXPERT", related: ["Angular", "React", "Next.js", "Node.js"] },
  { name: "JavaScript", x: 82, y: 17, meta: "ES2023 / TOOLING", level: "EXPERT", related: ["TypeScript", "React"] },
  { name: "React", x: 91, y: 46, meta: "HOOKS / RSC", level: "STRONG", related: ["Next.js", "TypeScript"] },
  { name: "Next.js", x: 82, y: 76, meta: "APP ROUTER / SSR", level: "STRONG", related: ["React", "Node.js"] },
  { name: "Node.js", x: 50, y: 92, meta: "SERVICES / STREAMS", level: "GROWING", related: ["REST APIs", "Docker", "AWS"] },
  { name: "REST APIs", x: 18, y: 78, meta: "CONTRACT FIRST", level: "STRONG", related: ["Node.js", "Angular"] },
  { name: "AWS", x: 7, y: 48, meta: "LAMBDA / S3 / CF", level: "GROWING", related: ["Docker", "Node.js"] },
  { name: "Git", x: 33, y: 34, meta: "TRUNK / REVIEW", level: "EXPERT", related: ["Docker"] },
  { name: "Docker", x: 68, y: 33, meta: "COMPOSE / CI", level: "GROWING", related: ["AWS", "Node.js"] },
  { name: "AI", x: 66, y: 65, meta: "LLM UX / RAG", level: "EXPLORING", related: ["TypeScript", "Node.js"] },
];

export function Skills() {
  const [active, setActive] = useState<Node | null>(null);

  const scope = useGsapScope<HTMLElement>((el, g) => {
    const q = g.utils.selector(el);
    const map = q("[data-map]")[0] as HTMLElement | undefined;
    if (map) {
      g.from(q("[data-anim='node']"), {
        opacity: 0,
        scale: 0.6,
        duration: 0.8,
        ease: "expo.out",
        stagger: { amount: 0.6, from: "random" },
        scrollTrigger: {
          trigger: map,
          start: "top 85%",
          once: true,
          onRefresh: (st) => console.log("DBG refresh", st.start, st.end, st.progress),
          onEnter: () => console.log("DBG enter nodes"),
        },
      });
      g.from(q("[data-anim='line']"), {
        opacity: 0,
        duration: 1,
        stagger: 0.05,
        scrollTrigger: { trigger: map, start: "top 85%", once: true },
      });
    }
    revealOnScroll(q("[data-anim='hud']"), { stagger: 0.08 });
  });


  const isDim = (name: string) =>
    active !== null && active.name !== name && !active.related.includes(name);

  return (
    <section ref={scope} id="skills" className="relative border-t border-border py-20 lg:py-32">
      <SectionHead index="02" title="SKILLS" meta="CONSTELLATION / HOVER TO INSPECT" />

      <div className="px-5 sm:px-8 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div data-map className="relative aspect-square w-full grid-bg border border-border">
              <svg
                className="absolute inset-0 size-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden
              >
                {NODES.map((n) => (
                  <line
                    key={n.name}
                    data-anim="line"
                    x1="50"
                    y1="50"
                    x2={n.x}
                    y2={n.y}
                    vectorEffect="non-scaling-stroke"
                    stroke={
                      active && (active.name === n.name || active.related.includes(n.name))
                        ? "var(--acid)"
                        : "var(--grid-line)"
                    }
                    strokeWidth="1"
                    className="transition-[stroke] duration-300"
                  />
                ))}
              </svg>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <span className="display block text-[7vw] leading-none lg:text-[3.4vw]">
                  ENGINEER
                  <span className="text-acid">ING</span>
                </span>
                <span className="label mt-2 block">CORE</span>
              </div>

              {NODES.map((n) => (
                <span
                  key={n.name}
                  data-anim="node"
                  style={{ left: `${n.x}%`, top: `${n.y}%` }}
                  className="absolute block"
                >
                  <button
                    data-cursor="INSPECT"
                    type="button"
                    onMouseEnter={() => setActive(n)}
                    onFocus={() => setActive(n)}
                    onMouseLeave={() => setActive(null)}
                    onBlur={() => setActive(null)}
                    aria-label={`${n.name} — ${n.level}, ${n.meta}`}
                    className={`block -translate-x-1/2 -translate-y-1/2 border bg-background px-2 py-1 font-mono text-[10px] whitespace-nowrap tracking-widest uppercase transition-all duration-300 sm:px-3 sm:text-xs ${
                      active?.name === n.name
                        ? "border-acid text-acid scale-125"
                        : isDim(n.name)
                          ? "border-border text-muted-foreground opacity-35"
                          : "border-border text-foreground"
                    }`}
                  >
                    {n.name}
                  </button>
                </span>
              ))}

            </div>
          </div>

          <div className="lg:col-span-4">
            <div data-anim="hud" className="border border-border p-5 sm:p-6">
              <p className="label">SELECTED NODE</p>
              <p className="display mt-3 text-[10vw] leading-[0.9] lg:text-[3vw]">
                {active?.name ?? "—"}
              </p>
              <dl className="mt-6 space-y-4 font-mono text-xs">
                <div className="flex justify-between border-b border-border pb-2">
                  <dt className="label">LEVEL</dt>
                  <dd className="text-acid">{active?.level ?? "IDLE"}</dd>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <dt className="label">META</dt>
                  <dd className="text-right">{active?.meta ?? "HOVER A NODE"}</dd>
                </div>
                <div>
                  <dt className="label">LINKED</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {(active?.related ?? ["—"]).map((r) => (
                      <span key={r} className="border border-border px-2 py-1">
                        {r}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
            <p data-anim="hud" className="label mt-6">
              11 NODES / 1 CORE / KEYBOARD ACCESSIBLE
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
