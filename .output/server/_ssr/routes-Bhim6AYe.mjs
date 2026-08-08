import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { a as magnetize, c as useGsapScope, l as usePointerDrift, n as Marquee, o as revealOnScroll, r as SmoothScroll, s as splitWords, t as Cursor } from "./Marquee-D4kll2Kk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Bhim6AYe.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Hero() {
	const scope = useGsapScope((el, g) => {
		const tl = g.timeline({ defaults: { ease: "expo.out" } });
		const q = g.utils.selector(el);
		tl.from(q("[data-anim='grid']"), {
			opacity: 0,
			scale: 1.15,
			duration: 1.4
		}).from(q("[data-anim='name-1']"), {
			xPercent: -110,
			opacity: 0,
			duration: 1.2
		}, .15).from(q("[data-anim='name-2']"), {
			xPercent: 110,
			opacity: 0,
			duration: 1.2
		}, .28).from(q("[data-anim='big']"), {
			scale: .7,
			opacity: 0,
			duration: 1.1,
			stagger: .08
		}, .5).from(q("[data-anim='shift']"), {
			yPercent: 120,
			opacity: 0,
			duration: 1
		}, .75).from(q("[data-anim='meta']"), {
			opacity: 0,
			y: 14,
			duration: .7,
			stagger: .07
		}, .9).from(q("[data-anim='bar']"), {
			scaleX: 0,
			transformOrigin: "left",
			duration: 1
		}, .6).from(q("[data-anim='scroll']"), {
			opacity: 0,
			y: -10,
			duration: .6
		}, 1.2);
		q("[data-split]").forEach((node) => {
			const words = splitWords(node);
			tl.from(words, {
				yPercent: 110,
				duration: .9,
				stagger: .04
			}, .85);
		});
		g.to(q("[data-anim='scroll-line']"), {
			scaleY: .2,
			transformOrigin: "top",
			repeat: -1,
			yoyo: true,
			duration: 1.1,
			ease: "power2.inOut"
		});
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		ref: scope,
		className: "relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-20 pb-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-anim": "grid",
				className: "grid-bg pointer-events-none absolute inset-0"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute top-1/2 left-1/2 hidden size-[46vw] -translate-x-1/2 -translate-y-1/2 rounded-full border border-border lg:block" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative px-5 sm:px-8 md:px-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-end justify-between gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							"data-anim": "meta",
							className: "label",
							children: "PORTFOLIO / 2026"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							"data-anim": "meta",
							className: "label",
							children: "LAT 22.57 / LON 88.36"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							"data-anim": "meta",
							className: "label text-acid",
							children: "● OPEN TO WORK"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-anim": "bar",
					className: "mt-4 h-px w-full bg-border"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative px-5 sm:px-8 md:px-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "display text-[22vw] leading-[0.78] sm:text-[19vw] lg:text-[15vw]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"data-anim": "name-1",
						className: "block",
						children: "AMAN"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"data-anim": "name-2",
						className: "block pl-[12vw] outline-type lg:pl-[22vw]",
						children: "ROY"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 grid gap-6 lg:mt-8 lg:grid-cols-12 lg:items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-7",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "display text-[10vw] leading-[0.85] sm:text-[7.5vw] lg:text-[5vw]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-anim": "big",
								className: "block text-acid",
								children: "FRONTEND"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-anim": "big",
								className: "block",
								children: "ENGINEER"
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-5 lg:pb-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "label mb-3",
								children: "BASED IN INDIA"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								"data-split": true,
								className: "max-w-sm font-mono text-xs leading-relaxed text-muted-foreground sm:text-sm",
								children: "Angular-deep frontend engineer building product surfaces that survive real users. Now extending into full stack systems and applied AI."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
								className: "mt-6 grid grid-cols-3 gap-3 border-t border-border pt-4",
								children: [
									["EXP", "4Y+"],
									["FOCUS", "PRODUCT"],
									["STACK", "TS/NODE"]
								].map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-anim": "meta",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "label",
										children: k
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "mt-1 font-mono text-sm",
										children: v
									})]
								}, k))
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative flex items-end justify-between px-5 sm:px-8 md:px-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#about",
					"data-anim": "scroll",
					"data-cursor": "SCROLL",
					className: "label group flex items-center gap-3 hover:!text-acid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"data-anim": "scroll-line",
						className: "block h-10 w-px bg-acid group-hover:bg-paper",
						"aria-hidden": true
					}), "SCROLL TO EXPLORE"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					"data-anim": "meta",
					className: "label hidden sm:block",
					children: "SECTION 00 / HERO"
				})]
			})
		]
	});
}
function SectionHead({ index, title, meta }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-10 flex items-baseline justify-between gap-4 px-5 sm:px-8 md:px-10 lg:mb-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-baseline gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "display text-acid text-[9vw] leading-none lg:text-[4vw]",
				children: index
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "label",
				children: title
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "label hidden text-right sm:block",
			children: meta
		})]
	});
}
var KEYWORDS = [
	"DESIGN",
	"ENGINEERING",
	"AI",
	"PERFORMANCE",
	"PRODUCT"
];
function About() {
	const driftRef = usePointerDrift("[data-key]", 22);
	const scope = useGsapScope((el, g) => {
		const q = g.utils.selector(el);
		q("[data-split]").forEach((node) => {
			const words = splitWords(node);
			g.from(words, {
				yPercent: 110,
				duration: 1,
				ease: "expo.out",
				stagger: .03,
				scrollTrigger: {
					trigger: node,
					start: "top 88%"
				}
			});
		});
		revealOnScroll(q("[data-anim='row']"), { stagger: .1 });
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		ref: scope,
		id: "about",
		className: "relative border-t border-border py-20 lg:py-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
			index: "01",
			title: "ABOUT",
			meta: "WHO IS BEHIND THE COMMITS"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-5 sm:px-8 md:px-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-10 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "display col-span-full text-[24vw] leading-[0.88] lg:col-span-5 lg:text-[12vw]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block",
							children: "WHO"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block pl-[6vw] outline-type lg:pl-[2vw]",
							children: "AM"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-acid",
							children: "I?"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: driftRef,
					className: "col-span-full lg:col-span-7 lg:pt-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							"data-split": true,
							className: "display text-[7.5vw] leading-[0.95] lg:text-[3.4vw] lg:leading-[1.02]",
							children: "I build interfaces for systems that cannot afford to be confusing."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 grid gap-8 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								"data-anim": "row",
								className: "font-mono text-sm leading-relaxed text-muted-foreground",
								children: "Four years deep in Angular — large component trees, RxJS data layers, design systems, and the unglamorous performance work that makes an enterprise app feel fast."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								"data-anim": "row",
								className: "font-mono text-sm leading-relaxed text-muted-foreground",
								children: "Now moving deliberately outward: Node services, cloud primitives, and applied AI interfaces where the hard part is trust, not the model call."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-12 flex flex-wrap gap-x-6 gap-y-3",
							children: KEYWORDS.map((word, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-key": true,
								"data-cursor": "",
								className: `display inline-block text-[9vw] leading-none lg:text-[4vw] ${i % 2 === 0 ? "text-acid" : "outline-type"}`,
								children: word
							}, word))
						})
					]
				})]
			})
		})]
	});
}
var NODES = [
	{
		name: "Angular",
		x: 18,
		y: 16,
		meta: "4 YRS / PRIMARY",
		level: "EXPERT",
		related: [
			"TypeScript",
			"REST APIs",
			"Node.js"
		]
	},
	{
		name: "TypeScript",
		x: 50,
		y: 8,
		meta: "STRICT MODE ALWAYS",
		level: "EXPERT",
		related: [
			"Angular",
			"React",
			"Next.js",
			"Node.js"
		]
	},
	{
		name: "JavaScript",
		x: 82,
		y: 17,
		meta: "ES2023 / TOOLING",
		level: "EXPERT",
		related: ["TypeScript", "React"]
	},
	{
		name: "React",
		x: 91,
		y: 46,
		meta: "HOOKS / RSC",
		level: "STRONG",
		related: ["Next.js", "TypeScript"]
	},
	{
		name: "Next.js",
		x: 82,
		y: 76,
		meta: "APP ROUTER / SSR",
		level: "STRONG",
		related: ["React", "Node.js"]
	},
	{
		name: "Node.js",
		x: 50,
		y: 92,
		meta: "SERVICES / STREAMS",
		level: "GROWING",
		related: [
			"REST APIs",
			"Docker",
			"AWS"
		]
	},
	{
		name: "REST APIs",
		x: 18,
		y: 78,
		meta: "CONTRACT FIRST",
		level: "STRONG",
		related: ["Node.js", "Angular"]
	},
	{
		name: "Git",
		x: 33,
		y: 34,
		meta: "TRUNK / REVIEW",
		level: "EXPERT",
		related: [""]
	},
	{
		name: "AI",
		x: 66,
		y: 65,
		meta: "LLM UX / RAG",
		level: "EXPLORING",
		related: ["TypeScript", "Node.js"]
	}
];
function Skills() {
	const [active, setActive] = (0, import_react.useState)(null);
	const scope = useGsapScope((el, g) => {
		const q = g.utils.selector(el);
		const map = q("[data-map]")[0];
		if (map) {
			g.from(q("[data-anim='node']"), {
				opacity: 0,
				scale: .6,
				duration: .8,
				ease: "expo.out",
				stagger: {
					amount: .6,
					from: "random"
				},
				scrollTrigger: {
					trigger: map,
					start: "top 85%",
					once: true
				}
			});
			g.from(q("[data-anim='line']"), {
				opacity: 0,
				duration: 1,
				stagger: .05,
				scrollTrigger: {
					trigger: map,
					start: "top 85%",
					once: true
				}
			});
		}
		revealOnScroll(q("[data-anim='hud']"), { stagger: .08 });
	});
	const isDim = (name) => active !== null && active.name !== name && !active.related.includes(name);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		ref: scope,
		id: "skills",
		className: "relative border-t border-border py-20 lg:py-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
			index: "02",
			title: "SKILLS",
			meta: "CONSTELLATION / HOVER TO INSPECT"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-5 sm:px-8 md:px-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-10 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "lg:col-span-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-map": true,
						className: "relative aspect-square w-full grid-bg border border-border",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
								className: "absolute inset-0 size-full",
								viewBox: "0 0 100 100",
								preserveAspectRatio: "none",
								"aria-hidden": true,
								children: NODES.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									"data-anim": "line",
									x1: "50",
									y1: "50",
									x2: n.x,
									y2: n.y,
									vectorEffect: "non-scaling-stroke",
									stroke: active && (active.name === n.name || active.related.includes(n.name)) ? "var(--acid)" : "var(--grid-line)",
									strokeWidth: "1",
									className: "transition-[stroke] duration-300"
								}, n.name))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "display block text-[7vw] leading-none lg:text-[3.4vw]",
									children: ["ENGINEER", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-acid",
										children: "ING"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "label mt-2 block",
									children: "CORE"
								})]
							}),
							NODES.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-anim": "node",
								style: {
									left: `${n.x}%`,
									top: `${n.y}%`
								},
								className: "absolute block",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									"data-cursor": "INSPECT",
									type: "button",
									onMouseEnter: () => setActive(n),
									onFocus: () => setActive(n),
									onMouseLeave: () => setActive(null),
									onBlur: () => setActive(null),
									"aria-label": `${n.name} — ${n.level}, ${n.meta}`,
									className: `block -translate-x-1/2 -translate-y-1/2 border bg-background px-2 py-1 font-mono text-[10px] whitespace-nowrap tracking-widest uppercase transition-all duration-300 sm:px-3 sm:text-xs ${active?.name === n.name ? "border-acid text-acid scale-125" : isDim(n.name) ? "border-border text-muted-foreground opacity-35" : "border-border text-foreground"}`,
									children: n.name
								})
							}, n.name))
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-anim": "hud",
						className: "border border-border p-5 sm:p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "label",
								children: "SELECTED NODE"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "display mt-3 text-[10vw] leading-[0.9] lg:text-[3vw]",
								children: active?.name ?? "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "mt-6 space-y-4 font-mono text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between border-b border-border pb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "label",
											children: "LEVEL"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "text-acid",
											children: active?.level ?? "IDLE"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between border-b border-border pb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "label",
											children: "META"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "text-right",
											children: active?.meta ?? "HOVER A NODE"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "label",
										children: "LINKED"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "mt-2 flex flex-wrap gap-2",
										children: (active?.related ?? ["—"]).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "border border-border px-2 py-1",
											children: r
										}, r))
									})] })
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"data-anim": "hud",
						className: "label mt-6",
						children: "11 NODES / 1 CORE / KEYBOARD ACCESSIBLE"
					})]
				})]
			})
		})]
	});
}
var ENTRIES = [
	{
		year: "Present",
		role: "Senior Software Developer",
		org: "Healthorbit AI",
		stack: [
			"Angular",
			"TypeScript",
			"Node.js",
			"LLM APIs"
		],
		duties: [
			"Owned the clinician-facing triage console end to end",
			"Built the streaming layer binding model output to app state",
			"Defined structured output contracts with the ML team"
		],
		win: "Cut time-to-decision by 41% across 1.2k weekly cases."
	},
	{
		year: "2025",
		role: "Software Developer",
		org: "Anviam Solutions",
		stack: [
			"Angular",
			"RxJS",
			"REST APIs",
			"AWS"
		],
		duties: [
			"Rebuilt the records data layer around cursor pagination",
			"Introduced an offline-tolerant optimistic write queue",
			"Led performance budgets and bundle governance"
		],
		win: "List load 8.1s → 0.6s; retired the paper fallback process."
	},
	{
		year: "2024",
		role: "Software Developer",
		org: "Anviam Solutions",
		stack: [
			"Angular",
			"RxJS",
			"REST APIs",
			"AWS"
		],
		duties: [
			"Rebuilt the records data layer around cursor pagination",
			"Introduced an offline-tolerant optimistic write queue",
			"Led performance budgets and bundle governance"
		],
		win: "List load 8.1s → 0.6s; retired the paper fallback process."
	},
	{
		year: "2022",
		role: "Frontend Developer",
		org: "Sandvok Softwares",
		stack: [
			"JavaScript",
			"Angular",
			"Git"
		],
		duties: [
			"Delivered client dashboards and internal tooling",
			"Converted design files into production component libraries",
			"Set up review culture and branch conventions"
		],
		win: "First production design system adopted by three clients."
	}
];
function Experience() {
	const scope = useGsapScope((el, g) => {
		const q = g.utils.selector(el);
		g.fromTo(q("[data-anim='spine']"), { scaleY: 0 }, {
			scaleY: 1,
			transformOrigin: "top",
			ease: "none",
			scrollTrigger: {
				trigger: el,
				start: "top 65%",
				end: "bottom 75%",
				scrub: .6
			}
		});
		q("[data-entry]").forEach((row) => {
			const el2 = row;
			g.timeline({
				scrollTrigger: {
					trigger: el2,
					start: "top 82%"
				},
				defaults: { ease: "expo.out" }
			}).from(el2.querySelector("[data-year]"), {
				xPercent: -30,
				opacity: 0,
				duration: 1
			}).from(el2.querySelector("[data-card]"), {
				y: 60,
				opacity: 0,
				duration: 1
			}, .1).from(el2.querySelectorAll("[data-tech]"), {
				opacity: 0,
				y: 12,
				stagger: .06
			}, .35).from(el2.querySelector("[data-dot]"), {
				scale: 0,
				duration: .5
			}, .2);
		});
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		ref: scope,
		className: "relative border-t border-border py-20 lg:py-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
			index: "03",
			title: "EXPERIENCE",
			meta: "TIMELINE / 2022 — 2025"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative px-5 sm:px-8 md:px-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-anim": "spine",
				className: "absolute top-0 bottom-0 left-5 w-px bg-acid sm:left-8 md:left-10 lg:left-1/2",
				"aria-hidden": true
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "space-y-16 lg:space-y-28",
				children: ENTRIES.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					"data-entry": true,
					className: `relative pl-8 lg:grid lg:grid-cols-2 lg:gap-14 lg:pl-0 ${i % 2 === 0 ? "" : "lg:[&>*:first-child]:order-2"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"data-dot": true,
							className: "absolute top-3 left-0 size-3 -translate-x-[5px] bg-acid lg:left-1/2",
							"aria-hidden": true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: i % 2 === 0 ? "lg:text-right lg:pr-14" : "lg:pl-14",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-year": true,
								className: "display block text-[18vw] leading-none text-acid lg:text-[9vw]",
								children: e.year
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "label mt-2 block",
								children: e.org
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-card": true,
							className: `mt-4 border-l-2 border-paper pl-5 lg:mt-3 ${i % 2 === 0 ? "lg:pl-8" : "lg:pr-8 lg:pl-8"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "display text-[6.5vw] leading-[0.95] lg:text-[2.2vw]",
									children: e.role
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-5 space-y-2 font-mono text-xs leading-relaxed text-muted-foreground sm:text-sm",
									children: e.duties.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-acid",
											children: "/"
										}), d]
									}, d))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-5 border-t border-border pt-4 font-mono text-xs tracking-wide uppercase sm:text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-acid",
										children: "KEY WIN — "
									}), e.win]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-5 flex flex-wrap gap-2",
									children: e.stack.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"data-tech": true,
										className: "border border-border px-2 py-1 font-mono text-[10px] tracking-widest uppercase",
										children: t
									}, t))
								})
							]
						})
					]
				}, e.year))
			})]
		})]
	});
}
var AREAS = [
	{
		name: "AI",
		pct: 62,
		note: "RAG PIPELINES / LLM UX / EVALS"
	},
	{
		name: "FULL STACK",
		pct: 74,
		note: "NODE SERVICES / DATA MODELLING"
	},
	{
		name: "DEVOPS",
		pct: 48,
		note: "DOCKER / CI / OBSERVABILITY"
	},
	{
		name: "SYSTEM DESIGN",
		pct: 55,
		note: "QUEUES / CACHING / TRADEOFFS"
	}
];
function Exploring() {
	const scope = useGsapScope((el, g) => {
		g.utils.selector(el)("[data-row]").forEach((row) => {
			const node = row;
			const bar = node.querySelector("[data-bar]");
			const val = node.querySelector("[data-val]");
			const target = Number(node.dataset["pct"] ?? 0);
			const counter = { v: 0 };
			g.timeline({ scrollTrigger: {
				trigger: node,
				start: "top 85%"
			} }).from(node.querySelector("[data-name]"), {
				yPercent: 100,
				opacity: 0,
				duration: .9,
				ease: "expo.out"
			}).fromTo(bar, { scaleX: 0 }, {
				scaleX: target / 100,
				duration: 1.3,
				ease: "expo.out"
			}, .1).to(counter, {
				v: target,
				duration: 1.3,
				ease: "expo.out",
				onUpdate: () => {
					if (val) val.textContent = `${Math.round(counter.v)}%`;
				}
			}, .1);
		});
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		ref: scope,
		className: "relative border-t border-border py-20 lg:py-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
			index: "05",
			title: "CURRENTLY EXPLORING",
			meta: "IN PROGRESS / LIVE"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-5 sm:px-8 md:px-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: AREAS.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				"data-row": true,
				"data-pct": a.pct,
				className: "border-t border-border py-6 lg:py-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end justify-between gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							"data-name": true,
							className: "display text-[12vw] leading-[0.9] lg:text-[5.5vw]",
							children: a.name
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-right",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"data-val": true,
							className: "display block text-acid text-[8vw] lg:text-[3vw]",
							children: "0%"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "label",
							children: a.note
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 h-2 w-full bg-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-bar": true,
						className: "h-full origin-left bg-acid"
					})
				})]
			}, a.name)) })
		})]
	});
}
var LINKS = [
	{
		label: "EMAIL",
		href: "mailto:roya5846@gmail.com"
	},
	{
		label: "LINKEDIN",
		href: "https://in.linkedin.com/in/aman-roy-584069201"
	},
	{
		label: "GITHUB",
		href: "https://github.com/AmanXRoy"
	},
	{
		label: "RESUME",
		href: "/resume.pdf"
	}
];
function Contact() {
	const linkRefs = (0, import_react.useRef)([]);
	const scope = useGsapScope((el, g) => {
		const q = g.utils.selector(el);
		q("[data-line]").forEach((node, i) => {
			const words = splitWords(node);
			g.from(words, {
				yPercent: 115,
				duration: 1.1,
				ease: "expo.out",
				stagger: .05,
				delay: i * .05,
				scrollTrigger: {
					trigger: el,
					start: "top 65%"
				}
			});
		});
		g.from(q("[data-link]"), {
			opacity: 0,
			x: -40,
			duration: .8,
			ease: "expo.out",
			stagger: .08,
			scrollTrigger: {
				trigger: q("[data-links]")[0],
				start: "top 85%"
			}
		});
	});
	(0, import_react.useEffect)(() => {
		const cleanups = linkRefs.current.filter(Boolean).map((el) => magnetize(el, .22));
		return () => cleanups.forEach((c) => c());
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		ref: scope,
		id: "contact",
		className: "relative border-t border-border py-20 grid-bg lg:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-5 sm:px-8 md:px-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "label",
					children: "06 / CONTACT"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "display mt-8 text-[16vw] leading-[0.82] lg:text-[10vw]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"data-line": true,
							className: "block overflow-hidden",
							children: "LET'S"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"data-line": true,
							className: "block overflow-hidden pl-[8vw] outline-acid",
							children: "BUILD"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"data-line": true,
							className: "block overflow-hidden",
							children: "SOMETHING"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"data-line": true,
							className: "block overflow-hidden pl-[14vw] text-acid",
							children: "USEFUL."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					"data-links": true,
					className: "mt-16 border-t border-border",
					children: LINKS.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "border-b border-border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							ref: (node) => {
								linkRefs.current[i] = node;
							},
							"data-link": true,
							"data-cursor": "OPEN",
							href: l.href,
							target: l.href.startsWith("http") ? "_blank" : void 0,
							rel: l.href.startsWith("http") ? "noreferrer" : void 0,
							className: "group flex items-center justify-between py-6 lg:py-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "display text-[10vw] leading-none transition-colors group-hover:text-acid lg:text-[5vw]",
								children: l.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "display text-[10vw] leading-none text-acid transition-transform duration-500 group-hover:translate-x-3 lg:text-[5vw]",
								children: "→"
							})]
						})
					}, l.label))
				})
			]
		})
	});
}
function Footer() {
	const year = (/* @__PURE__ */ new Date()).getFullYear();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "relative border-t border-border",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "display border-b border-border py-4 text-[9vw] leading-none lg:text-[5vw]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Marquee, {
				items: [
					"FRONTEND",
					"FULL STACK",
					"AI",
					"ENGINEERING"
				],
				accentEvery: 3,
				speed: "normal"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 gap-y-10 px-5 py-12 sm:px-8 md:grid-cols-4 md:px-10 lg:py-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "col-span-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "display text-[16vw] leading-[0.85] lg:text-[8vw]",
						children: [
							"AMAN",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "outline-type",
								children: "ROY"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "label",
						children: "LOCATION"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-mono text-sm",
						children: "Ludhiana, Punjab"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "label mt-6",
						children: "AVAILABILITY"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-mono text-sm text-acid",
						children: "OPEN — FULL TIME / CONTRACT"
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "label",
						children: "ELSEWHERE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 space-y-2 font-mono text-sm",
						children: [
							["GITHUB", "https://github.com/AmanXRoy"],
							["LINKEDIN", "https://in.linkedin.com/in/aman-roy-584069201"],
							["EMAIL", "mailto:roya5846@gmail.com"]
						].map(([label, href]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href,
							target: href.startsWith("http") ? "_blank" : void 0,
							rel: href.startsWith("http") ? "noreferrer" : void 0,
							className: "hover:text-acid",
							children: [label, " →"]
						}) }, label))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "label mt-6",
						children: ["© ", year]
					})
				] })
			]
		})]
	});
}
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grain min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SmoothScroll, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cursor, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "label border-y border-border py-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Marquee, {
						items: [
							"HTML",
							"CSS",
							"JAVASCRIPT",
							"REACT",
							"NEXT.JS",
							"ANGULAR",
							"TYPESCRIPT",
							"NODE.JS",
							"DESIGN SYSTEMS"
						],
						separator: "/",
						speed: "slow",
						accentEvery: 4
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skills, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Experience, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Exploring, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, {})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { Index as component };
