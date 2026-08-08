import { useEffect, useRef, useState } from "react";
import { initGsap, isDesktop, reducedMotion } from "@/lib/motion";

type State = { label: string; size: number };

/** Desktop-only custom cursor. Reads data-cursor="label" from hovered elements. */
export function Cursor() {
  const dot = useRef<HTMLDivElement | null>(null);
  const ring = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState<State>({ label: "", size: 1 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!isDesktop() || reducedMotion() || window.matchMedia("(pointer: coarse)").matches) return;
    setEnabled(true);
    const gsap = initGsap();

    const move = (e: MouseEvent) => {
      gsap.to(dot.current, { x: e.clientX, y: e.clientY, duration: 0.08 });
      gsap.to(ring.current, { x: e.clientX, y: e.clientY, duration: 0.45, ease: "power3.out" });
    };

    const over = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor], a, button",
      );
      if (!target) {
        setState({ label: "", size: 1 });
        return;
      }
      const label = target.dataset["cursor"] ?? "";
      setState({ label, size: label ? 3.4 : 2.2 });
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    initGsap().to(ring.current, { scale: state.size, duration: 0.4, ease: "power3.out" });
  }, [state, enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100] hidden lg:block">
      <div
        ref={ring}
        className="absolute -top-4 -left-4 flex size-8 items-center justify-center rounded-full border border-acid"
      >
        <span className="font-mono text-[3px] tracking-[0.2em] text-acid uppercase">
          {state.label}
        </span>
      </div>
      <div ref={dot} className="absolute -top-[2px] -left-[2px] size-1 rounded-full bg-acid" />
    </div>
  );
}
