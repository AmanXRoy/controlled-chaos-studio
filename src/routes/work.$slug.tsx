import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { getProject, projects, type Project } from "@/data/projects";
import { Cursor } from "@/components/Cursor";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Marquee } from "@/components/Marquee";
import { useGsapScope, splitWords, clipReveal, revealOnScroll } from "@/lib/motion";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Unavailable" }, { name: "robots", content: "noindex" }] };
    }
    const p = loaderData.project;
    const title = `${p.title} — ${p.category} case study / AMN ROY`;
    const description = p.blurb;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CaseStudy,
});

function CaseStudy() {
  const { project } = Route.useLoaderData() as { project: Project };
  const next = projects[(projects.findIndex((p) => p.slug === project.slug) + 1) % projects.length]!;

  const scope = useGsapScope<HTMLElement>(
    (el, g) => {
      const q = g.utils.selector(el);
      const tl = g.timeline({ defaults: { ease: "expo.out" } });
      tl.from(q("[data-anim='num']"), { scale: 0.6, opacity: 0, duration: 1 })
        .from(q("[data-anim='meta']"), { opacity: 0, y: 16, stagger: 0.06, duration: 0.7 }, 0.2);

      q("[data-line]").forEach((node) => {
        const words = splitWords(node as HTMLElement);
        tl.from(words, { yPercent: 115, duration: 1, stagger: 0.05 }, 0.15);
      });

      clipReveal(q("[data-hero-media]"));
      revealOnScroll(q("[data-block]"), { stagger: 0.1 });

      g.from(q("[data-arch]"), {
        opacity: 0,
        x: -50,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.12,
        scrollTrigger: { trigger: q("[data-arch]")[0] as HTMLElement, start: "top 85%" },
      });
      g.fromTo(
        q("[data-arch-line]"),
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: {
            trigger: q("[data-arch-wrap]")[0] as HTMLElement,
            start: "top 75%",
            end: "bottom 80%",
            scrub: 0.5,
          },
        },
      );
      revealOnScroll(q("[data-result]"), { stagger: 0.1 });
    },
    [project.slug],
  );

  return (
    <div className="grain min-h-screen">
      <SmoothScroll />
      <Cursor />

      <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
        <div className="flex items-center justify-between px-5 py-4 sm:px-8 md:px-10">
          <Link to="/" data-cursor="BACK" className="label flex items-center gap-2 !text-paper">
            <ArrowLeft className="size-3" aria-hidden /> INDEX
          </Link>
          <span className="label !text-paper">CASE STUDY / {project.num}</span>
        </div>
      </header>

      <main ref={scope}>
        <section className="grid-bg px-5 pt-28 pb-12 sm:px-8 md:px-10 lg:pt-36">
          <div className="flex items-end justify-between gap-6 border-b border-border pb-6">
            <p className="label">PROJECT</p>
            <span data-anim="num" className="display text-acid text-[24vw] leading-none lg:text-[12vw]">
              {project.num}
            </span>
          </div>

          <h1 className="display mt-8 text-[16vw] leading-[0.85] lg:text-[9vw]">
            <span data-line className="block overflow-hidden">
              {project.title}
            </span>
          </h1>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-6 lg:grid-cols-4">
            {[
              ["ROLE", project.role],
              ["CATEGORY", project.category],
              ["YEAR", project.year],
              ["STACK", project.stack.join(" / ")],
            ].map(([k, v]) => (
              <div key={k} data-anim="meta">
                <dt className="label">{k}</dt>
                <dd className="mt-2 font-mono text-xs tracking-wide uppercase sm:text-sm">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="px-5 sm:px-8 md:px-10">
          <div data-hero-media className="aspect-16/9 w-full overflow-hidden border-2 border-paper">
            <img
              src={project.image}
              alt={`${project.title} interface`}
              width={1600}
              height={1200}
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
            />
          </div>
        </section>

        <section className="grid gap-12 px-5 py-20 sm:px-8 md:px-10 lg:grid-cols-2 lg:gap-20 lg:py-28">
          <div data-block>
            <p className="label">01 / DIAGNOSIS</p>
            <h2 className="display mt-4 text-[9vw] leading-[0.9] lg:text-[3.4vw]">THE PROBLEM</h2>
            <p className="mt-6 font-mono text-sm leading-relaxed text-muted-foreground">
              {project.problem}
            </p>
          </div>
          <div data-block className="lg:pt-24">
            <p className="label">02 / RESPONSE</p>
            <h2 className="display mt-4 text-[9vw] leading-[0.9] text-acid lg:text-[3.4vw]">
              THE SOLUTION
            </h2>
            <p className="mt-6 font-mono text-sm leading-relaxed text-muted-foreground">
              {project.solution}
            </p>
          </div>
        </section>

        <section data-arch-wrap className="relative border-t border-border px-5 py-20 sm:px-8 md:px-10 lg:py-28">
          <div className="flex items-baseline gap-4">
            <span className="label">ARCHITECTURE</span>
            <span className="label">{project.architecture.length} LAYERS</span>
          </div>
          <h2 className="display mt-4 text-[13vw] leading-[0.9] lg:text-[6vw]">ARCHITECTURE</h2>

          <div className="relative mt-12 pl-10">
            <div
              data-arch-line
              className="absolute top-0 bottom-0 left-[7px] w-px bg-acid"
              aria-hidden
            />
            <ol className="space-y-8">
              {project.architecture.map((layer, i) => (
                <li key={layer.label} data-arch className="relative">
                  <span
                    className="absolute top-2 -left-10 size-4 border-2 border-acid bg-background"
                    aria-hidden
                  />
                  <div className="border-l-2 border-paper pl-5">
                    <p className="label">
                      LAYER {String(i + 1).padStart(2, "0")} / {layer.label}
                    </p>
                    <p className="mt-2 font-mono text-sm sm:text-base">{layer.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-border px-5 py-20 sm:px-8 md:px-10 lg:py-28">
          <span className="label">RESULT</span>
          <h2 className="display mt-4 text-[13vw] leading-[0.9] lg:text-[6vw]">RESULT</h2>
          <ul className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-3">
            {project.results.map((r) => (
              <li key={r.metric} data-result className="bg-background p-6 lg:p-10">
                <p className="display text-[10vw] leading-none text-acid lg:text-[4vw]">{r.value}</p>
                <p className="label mt-4">{r.metric}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-border">
          <Link
            to="/work/$slug"
            params={{ slug: next.slug }}
            data-cursor="NEXT"
            className="group block px-5 py-16 sm:px-8 md:px-10 lg:py-24"
          >
            <span className="label">NEXT PROJECT / {next.num}</span>
            <p className="display mt-4 text-[14vw] leading-[0.9] transition-colors group-hover:text-acid lg:text-[7vw]">
              {next.title} →
            </p>
          </Link>
        </section>

        <div className="display border-y border-border py-4 text-[9vw] leading-none lg:text-[5vw]">
          <Marquee items={["FRONTEND", "FULL STACK", "AI", "ENGINEERING"]} accentEvery={3} />
        </div>
      </main>
    </div>
  );
}
