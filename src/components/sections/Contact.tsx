import { useEffect, useRef } from "react";
import { magnetize, useGsapScope, splitWords } from "@/lib/motion";

const LINKS = [
  { label: "EMAIL", href: "mailto:roya5846@gmail.com" },
  { label: "LINKEDIN", href: "https://in.linkedin.com/in/aman-roy-584069201" },
  { label: "GITHUB", href: "https://github.com/AmanXRoy" },
  { label: "RESUME", href: "/resume.pdf" },
];

export function Contact() {
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const scope = useGsapScope<HTMLElement>((el, g) => {
    const q = g.utils.selector(el);
    q("[data-line]").forEach((node, i) => {
      const words = splitWords(node as HTMLElement);
      g.from(words, {
        yPercent: 115,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.05,
        delay: i * 0.05,
        scrollTrigger: { trigger: el, start: "top 65%" },
      });
    });
    g.from(q("[data-link]"), {
      opacity: 0,
      x: -40,
      duration: 0.8,
      ease: "expo.out",
      stagger: 0.08,
      scrollTrigger: { trigger: q("[data-links]")[0] as HTMLElement, start: "top 85%" },
    });
  });

  useEffect(() => {
    const cleanups = linkRefs.current.filter(Boolean).map((el) => magnetize(el!, 0.22));
    return () => cleanups.forEach((c) => c());
  }, []);

  return (
    <section
      ref={scope}
      id="contact"
      className="relative border-t border-border py-20 grid-bg lg:py-32"
    >
      <div className="px-5 sm:px-8 md:px-10">
        <p className="label">06 / CONTACT</p>

        <h2 className="display mt-8 text-[16vw] leading-[0.82] lg:text-[10vw]">
          <span data-line className="block overflow-hidden">
            LET&apos;S
          </span>
          <span data-line className="block overflow-hidden pl-[8vw] outline-acid">
            BUILD
          </span>
          <span data-line className="block overflow-hidden">
            SOMETHING
          </span>
          <span data-line className="block overflow-hidden pl-[14vw] text-acid">
            USEFUL.
          </span>
        </h2>

        <ul data-links className="mt-16 border-t border-border">
          {LINKS.map((l, i) => (
            <li key={l.label} className="border-b border-border">
              <a
                ref={(node) => {
                  linkRefs.current[i] = node;
                }}
                data-link
                data-cursor="OPEN"
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noreferrer" : undefined}
                className="group flex items-center justify-between py-6 lg:py-8"
              >
                <span className="display text-[10vw] leading-none transition-colors group-hover:text-acid lg:text-[5vw]">
                  {l.label}
                </span>
                <span className="display text-[10vw] leading-none text-acid transition-transform duration-500 group-hover:translate-x-3 lg:text-[5vw]">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
