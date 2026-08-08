import { useEffect, useRef, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

/** Register GSAP plugins once, client-side only. */
export function initGsap() {
  if (typeof window !== "undefined" && !registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return gsap;
}

export function reducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function isDesktop() {
  return typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches;
}

/**
 * Scoped GSAP effect. The callback receives the scope element and a gsap
 * instance; every tween created inside is reverted on cleanup.
 */
export function useGsapScope<T extends HTMLElement>(
  fn: (scope: T, g: typeof gsap) => void,
  deps: unknown[] = [],
): RefObject<T | null> {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const g = initGsap();
    if (reducedMotion()) {
      g.set(el.querySelectorAll("[data-anim]"), { opacity: 1, clearProps: "all" });
      return;
    }
    const ctx = g.context(() => fn(el, g), el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}

/** Wrap each word of an element in spans so they can be animated individually. */
export function splitWords(el: HTMLElement) {
  if (el.dataset["split"] === "done") {
    return Array.from(el.querySelectorAll<HTMLElement>(".w-inner"));
  }
  const words = (el.textContent ?? "").split(/\s+/).filter(Boolean);
  el.textContent = "";
  const inners: HTMLElement[] = [];
  words.forEach((word, i) => {
    const outer = document.createElement("span");
    outer.className = "inline-block overflow-hidden align-bottom";
    const inner = document.createElement("span");
    inner.className = "w-inner inline-block";
    inner.textContent = word;
    outer.appendChild(inner);
    el.appendChild(outer);
    if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
    inners.push(inner);
  });
  el.dataset["split"] = "done";
  return inners;
}

/** Standard scroll-triggered reveal for a set of elements. */
export function revealOnScroll(
  targets: gsap.DOMTarget,
  opts: { y?: number; stagger?: number; start?: string; trigger?: Element } = {},
) {
  const g = initGsap();
  const els = gsap.utils.toArray<HTMLElement>(targets);
  if (!els.length) return;
  return g.fromTo(
    els,
    { yPercent: 0, y: opts.y ?? 40, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.9,
      ease: "expo.out",
      stagger: opts.stagger ?? 0.08,
      scrollTrigger: {
        trigger: opts.trigger ?? els[0]!,
        start: opts.start ?? "top 85%",
      },
    },
  );
}

/** Clip-path reveal, used for large media blocks. */
export function clipReveal(target: gsap.DOMTarget, trigger?: Element) {
  const g = initGsap();
  const els = gsap.utils.toArray<HTMLElement>(target);
  if (!els.length) return;
  return g.fromTo(
    els,
    { clipPath: "inset(0% 0% 100% 0%)", scale: 1.12 },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      scale: 1,
      duration: 1.2,
      ease: "expo.out",
      scrollTrigger: { trigger: trigger ?? els[0]!, start: "top 88%" },
    },
  );
}

/** Magnetic hover: element drifts toward the pointer. */
export function magnetize(el: HTMLElement, strength = 0.35) {
  const g = initGsap();
  if (reducedMotion() || !isDesktop()) return () => {};
  const onMove = (e: MouseEvent) => {
    const r = el.getBoundingClientRect();
    g.to(el, {
      x: (e.clientX - (r.left + r.width / 2)) * strength,
      y: (e.clientY - (r.top + r.height / 2)) * strength * 0.6,
      duration: 0.5,
      ease: "power3.out",
    });
  };
  const onLeave = () => g.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.4)" });
  el.addEventListener("mousemove", onMove);
  el.addEventListener("mouseleave", onLeave);
  return () => {
    el.removeEventListener("mousemove", onMove);
    el.removeEventListener("mouseleave", onLeave);
  };
}

/** Subtle pointer-driven parallax for decorative / highlighted words. */
export function usePointerDrift<T extends HTMLElement>(selector: string, amount = 18) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const scope = ref.current;
    if (!scope || reducedMotion() || !isDesktop()) return;
    const g = initGsap();
    const items = Array.from(scope.querySelectorAll<HTMLElement>(selector));
    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      items.forEach((item, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        g.to(item, {
          x: ((e.clientX - cx) / cx) * amount * dir,
          y: ((e.clientY - cy) / cy) * (amount * 0.5) * dir,
          duration: 1,
          ease: "power2.out",
        });
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [selector, amount]);
  return ref;
}
