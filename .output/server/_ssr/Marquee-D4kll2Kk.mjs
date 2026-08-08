import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { r as gsapWithCSS, t as ScrollTrigger } from "../_libs/gsap.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Marquee-D4kll2Kk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var registered = false;
/** Register GSAP plugins once, client-side only. */
function initGsap() {
	if (typeof window !== "undefined" && !registered) {
		gsapWithCSS.registerPlugin(ScrollTrigger);
		registered = true;
	}
	return gsapWithCSS;
}
function reducedMotion() {
	return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function isDesktop() {
	return typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches;
}
/**
* Scoped GSAP effect. The callback receives the scope element and a gsap
* instance; every tween created inside is reverted on cleanup.
*/
function useGsapScope(fn, deps = []) {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el) return;
		const g = initGsap();
		if (reducedMotion()) {
			g.set(el.querySelectorAll("[data-anim]"), {
				opacity: 1,
				clearProps: "all"
			});
			return;
		}
		const ctx = g.context(() => fn(el, g), el);
		return () => ctx.revert();
	}, deps);
	return ref;
}
/** Wrap each word of an element in spans so they can be animated individually. */
function splitWords(el) {
	if (el.dataset["split"] === "done") return Array.from(el.querySelectorAll(".w-inner"));
	const words = (el.textContent ?? "").split(/\s+/).filter(Boolean);
	el.textContent = "";
	const inners = [];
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
function revealOnScroll(targets, opts = {}) {
	const g = initGsap();
	const els = gsapWithCSS.utils.toArray(targets);
	if (!els.length) return;
	return g.fromTo(els, {
		yPercent: 0,
		y: opts.y ?? 40,
		opacity: 0
	}, {
		y: 0,
		opacity: 1,
		duration: .9,
		ease: "expo.out",
		stagger: opts.stagger ?? .08,
		scrollTrigger: {
			trigger: opts.trigger ?? els[0],
			start: opts.start ?? "top 85%"
		}
	});
}
/** Clip-path reveal, used for large media blocks. */
function clipReveal(target, trigger) {
	const g = initGsap();
	const els = gsapWithCSS.utils.toArray(target);
	if (!els.length) return;
	return g.fromTo(els, {
		clipPath: "inset(0% 0% 100% 0%)",
		scale: 1.12
	}, {
		clipPath: "inset(0% 0% 0% 0%)",
		scale: 1,
		duration: 1.2,
		ease: "expo.out",
		scrollTrigger: {
			trigger: trigger ?? els[0],
			start: "top 88%"
		}
	});
}
/** Magnetic hover: element drifts toward the pointer. */
function magnetize(el, strength = .35) {
	const g = initGsap();
	if (reducedMotion() || !isDesktop()) return () => {};
	const onMove = (e) => {
		const r = el.getBoundingClientRect();
		g.to(el, {
			x: (e.clientX - (r.left + r.width / 2)) * strength,
			y: (e.clientY - (r.top + r.height / 2)) * strength * .6,
			duration: .5,
			ease: "power3.out"
		});
	};
	const onLeave = () => g.to(el, {
		x: 0,
		y: 0,
		duration: .7,
		ease: "elastic.out(1,0.4)"
	});
	el.addEventListener("mousemove", onMove);
	el.addEventListener("mouseleave", onLeave);
	return () => {
		el.removeEventListener("mousemove", onMove);
		el.removeEventListener("mouseleave", onLeave);
	};
}
/** Subtle pointer-driven parallax for decorative / highlighted words. */
function usePointerDrift(selector, amount = 18) {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const scope = ref.current;
		if (!scope || reducedMotion() || !isDesktop()) return;
		const g = initGsap();
		const items = Array.from(scope.querySelectorAll(selector));
		const onMove = (e) => {
			const cx = window.innerWidth / 2;
			const cy = window.innerHeight / 2;
			items.forEach((item, i) => {
				const dir = i % 2 === 0 ? 1 : -1;
				g.to(item, {
					x: (e.clientX - cx) / cx * amount * dir,
					y: (e.clientY - cy) / cy * (amount * .5) * dir,
					duration: 1,
					ease: "power2.out"
				});
			});
		};
		window.addEventListener("mousemove", onMove);
		return () => window.removeEventListener("mousemove", onMove);
	}, [selector, amount]);
	return ref;
}
/** Desktop-only custom cursor. Reads data-cursor="label" from hovered elements. */
function Cursor() {
	const dot = (0, import_react.useRef)(null);
	const ring = (0, import_react.useRef)(null);
	const [state, setState] = (0, import_react.useState)({
		label: "",
		size: 1
	});
	const [enabled, setEnabled] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!isDesktop() || reducedMotion() || window.matchMedia("(pointer: coarse)").matches) return;
		setEnabled(true);
		const gsap = initGsap();
		const move = (e) => {
			gsap.to(dot.current, {
				x: e.clientX,
				y: e.clientY,
				duration: .08
			});
			gsap.to(ring.current, {
				x: e.clientX,
				y: e.clientY,
				duration: .45,
				ease: "power3.out"
			});
		};
		const over = (e) => {
			const target = e.target?.closest("[data-cursor], a, button");
			if (!target) {
				setState({
					label: "",
					size: 1
				});
				return;
			}
			const label = target.dataset["cursor"] ?? "";
			setState({
				label,
				size: label ? 3.4 : 2.2
			});
		};
		window.addEventListener("mousemove", move);
		window.addEventListener("mouseover", over);
		return () => {
			window.removeEventListener("mousemove", move);
			window.removeEventListener("mouseover", over);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!enabled) return;
		initGsap().to(ring.current, {
			scale: state.size,
			duration: .4,
			ease: "power3.out"
		});
	}, [state, enabled]);
	if (!enabled) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"aria-hidden": true,
		className: "pointer-events-none fixed inset-0 z-[100] hidden lg:block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: ring,
			className: "absolute -top-4 -left-4 flex size-8 items-center justify-center rounded-full border border-acid",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-[3px] tracking-[0.2em] text-acid uppercase",
				children: state.label
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: dot,
			className: "absolute -top-[2px] -left-[2px] size-1 rounded-full bg-acid"
		})]
	});
}
/** Lenis smooth scrolling, wired into the GSAP ticker + ScrollTrigger. */
function SmoothScroll() {
	(0, import_react.useEffect)(() => {
		if (reducedMotion()) return;
		let destroy = () => {};
		let cancelled = false;
		(async () => {
			const [{ default: Lenis }, { ScrollTrigger }] = await Promise.all([import("../_libs/lenis.mjs").then((n) => n.t), import("../_libs/gsap.mjs").then((n) => n.n)]);
			if (cancelled) return;
			const gsap = initGsap();
			const lenis = new Lenis({
				duration: 1.1,
				smoothWheel: true
			});
			lenis.on("scroll", ScrollTrigger.update);
			const tick = (time) => lenis.raf(time * 1e3);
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
function Marquee({ items, separator = "×", speed = "normal", reverse = false, className = "", accentEvery = 0 }) {
	const anim = reverse ? "marquee-rev" : speed === "slow" ? "marquee-slow" : "marquee-track";
	const loop = [
		...items,
		...items,
		...items,
		...items
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `overflow-hidden ${className}`,
		"aria-hidden": true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `flex w-max items-center ${anim}`,
			children: loop.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: accentEvery && i % accentEvery === 0 ? "text-acid" : void 0,
					children: item
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mx-6 text-muted-foreground sm:mx-10",
					children: separator
				})]
			}, i))
		})
	});
}
//#endregion
export { magnetize as a, useGsapScope as c, clipReveal as i, usePointerDrift as l, Marquee as n, revealOnScroll as o, SmoothScroll as r, splitWords as s, Cursor as t };
