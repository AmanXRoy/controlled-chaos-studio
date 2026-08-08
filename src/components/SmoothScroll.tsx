import { useEffect } from "react";
import { initGsap, reducedMotion } from "@/lib/motion";

/** Lenis smooth scrolling, wired into the GSAP ticker + ScrollTrigger. */
export function SmoothScroll() {
  useEffect(() => {
    if (reducedMotion()) return;
    let destroy = () => {};
    let cancelled = false;

    (async () => {
      const [{ default: Lenis }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      const gsap = initGsap();
      const lenis = new Lenis({ duration: 1.1, smoothWheel: true });

      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      destroy = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    })();

    return () => {
      cancelled = true;
      destroy();
    };
  }, []);

  return null;
}
