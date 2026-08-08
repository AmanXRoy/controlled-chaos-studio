import { useGsapScope, splitWords, usePointerDrift, revealOnScroll } from "@/lib/motion";
import { SectionHead } from "@/components/SectionHead";

const KEYWORDS = ["DESIGN", "ENGINEERING", "AI", "PERFORMANCE", "PRODUCT"];

export function About() {
  const driftRef = usePointerDrift<HTMLDivElement>("[data-key]", 22);

  const scope = useGsapScope<HTMLElement>((el, g) => {
    const q = g.utils.selector(el);
    q("[data-split]").forEach((node) => {
      const words = splitWords(node as HTMLElement);
      g.from(words, {
        yPercent: 110,
        duration: 1,
        ease: "expo.out",
        stagger: 0.03,
        scrollTrigger: { trigger: node as HTMLElement, start: "top 88%" },
      });
    });
    revealOnScroll(q("[data-anim='row']"), { stagger: 0.1 });
  });

  return (
    <section ref={scope} id="about" className="relative border-t border-border py-20 lg:py-32">
      <SectionHead index="01" title="ABOUT" meta="WHO IS BEHIND THE COMMITS" />

      <div className="px-5 sm:px-8 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 className="display col-span-full text-[24vw] leading-[0.88] lg:col-span-5 lg:text-[12vw]">
            <span className="block">WHO</span>
            <span className="block pl-[6vw] outline-type lg:pl-[2vw]">AM</span>
            <span className="block text-acid">I?</span>
          </h2>

          <div ref={driftRef} className="col-span-full lg:col-span-7 lg:pt-10">
            <p
              data-split
              className="display text-[7.5vw] leading-[0.95] lg:text-[3.4vw] lg:leading-[1.02]"
            >
              I build interfaces for systems that cannot afford to be confusing.
            </p>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <p
                data-anim="row"
                className="font-mono text-sm leading-relaxed text-muted-foreground"
              >
                Four years deep in Angular — large component trees, RxJS data layers, design
                systems, and the unglamorous performance work that makes an enterprise app feel
                fast.
              </p>
              <p
                data-anim="row"
                className="font-mono text-sm leading-relaxed text-muted-foreground"
              >
                Now moving deliberately outward: Node services, cloud primitives, and applied AI
                interfaces where the hard part is trust, not the model call.
              </p>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3">
              {KEYWORDS.map((word, i) => (
                <span
                  key={word}
                  data-key
                  data-cursor=""
                  className={`display inline-block text-[9vw] leading-none lg:text-[4vw] ${
                    i % 2 === 0 ? "text-acid" : "outline-type"
                  }`}
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-2 border-t border-border lg:grid-cols-4">
          {[
            ["01", "ANGULAR AT SCALE"],
            ["02", "DESIGN SYSTEMS"],
            ["03", "NODE + CLOUD"],
            ["04", "APPLIED AI"],
          ].map(([n, label]) => (
            <li
              key={n}
              data-anim="row"
              className="border-b border-r border-border p-5 sm:p-6 lg:border-b-0"
            >
              <span className="label">{n}</span>
              <p className="mt-6 font-mono text-xs tracking-wider uppercase sm:text-sm">{label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
