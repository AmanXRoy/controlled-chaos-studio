import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { _ as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Route, r as projects } from "./router-BQ1DJ0cY.mjs";
import { c as useGsapScope, i as clipReveal, n as Marquee, o as revealOnScroll, r as SmoothScroll, s as splitWords, t as Cursor } from "./Marquee-D4kll2Kk.mjs";
import { t as ArrowLeft } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/work._slug-CzsUo3lK.js
var import_jsx_runtime = require_jsx_runtime();
function CaseStudy() {
	const { project } = Route.useLoaderData();
	const next = projects[(projects.findIndex((p) => p.slug === project.slug) + 1) % projects.length];
	const scope = useGsapScope((el, g) => {
		const q = g.utils.selector(el);
		const tl = g.timeline({ defaults: { ease: "expo.out" } });
		tl.from(q("[data-anim='num']"), {
			scale: .6,
			opacity: 0,
			duration: 1
		}).from(q("[data-anim='meta']"), {
			opacity: 0,
			y: 16,
			stagger: .06,
			duration: .7
		}, .2);
		q("[data-line]").forEach((node) => {
			const words = splitWords(node);
			tl.from(words, {
				yPercent: 115,
				duration: 1,
				stagger: .05
			}, .15);
		});
		clipReveal(q("[data-hero-media]"));
		revealOnScroll(q("[data-block]"), { stagger: .1 });
		g.from(q("[data-arch]"), {
			opacity: 0,
			x: -50,
			duration: .9,
			ease: "expo.out",
			stagger: .12,
			scrollTrigger: {
				trigger: q("[data-arch]")[0],
				start: "top 85%"
			}
		});
		g.fromTo(q("[data-arch-line]"), { scaleY: 0 }, {
			scaleY: 1,
			transformOrigin: "top",
			ease: "none",
			scrollTrigger: {
				trigger: q("[data-arch-wrap]")[0],
				start: "top 75%",
				end: "bottom 80%",
				scrub: .5
			}
		});
		revealOnScroll(q("[data-result]"), { stagger: .1 });
	}, [project.slug]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grain min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SmoothScroll, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cursor, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "fixed inset-x-0 top-0 z-50 mix-blend-difference",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between px-5 py-4 sm:px-8 md:px-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						"data-cursor": "BACK",
						className: "label flex items-center gap-2 !text-paper",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
							className: "size-3",
							"aria-hidden": true
						}), " INDEX"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "label !text-paper",
						children: ["CASE STUDY / ", project.num]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				ref: scope,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "grid-bg px-5 pt-28 pb-12 sm:px-8 md:px-10 lg:pt-36",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-end justify-between gap-6 border-b border-border pb-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "label",
									children: "PROJECT"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"data-anim": "num",
									className: "display text-acid text-[24vw] leading-none lg:text-[12vw]",
									children: project.num
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "display mt-8 text-[16vw] leading-[0.85] lg:text-[9vw]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"data-line": true,
									className: "block overflow-hidden",
									children: project.title
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
								className: "mt-10 grid grid-cols-2 gap-6 border-t border-border pt-6 lg:grid-cols-4",
								children: [
									["ROLE", project.role],
									["CATEGORY", project.category],
									["YEAR", project.year],
									["STACK", project.stack.join(" / ")]
								].map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									"data-anim": "meta",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "label",
										children: k
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "mt-2 font-mono text-xs tracking-wide uppercase sm:text-sm",
										children: v
									})]
								}, k))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "px-5 sm:px-8 md:px-10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"data-hero-media": true,
							className: "aspect-16/9 w-full overflow-hidden border-2 border-paper",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: project.image,
								alt: `${project.title} interface`,
								width: 1600,
								height: 1200,
								loading: "lazy",
								decoding: "async",
								className: "size-full object-cover"
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "grid gap-12 px-5 py-20 sm:px-8 md:px-10 lg:grid-cols-2 lg:gap-20 lg:py-28",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-block": true,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "label",
									children: "01 / DIAGNOSIS"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "display mt-4 text-[9vw] leading-[0.9] lg:text-[3.4vw]",
									children: "THE PROBLEM"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-6 font-mono text-sm leading-relaxed text-muted-foreground",
									children: project.problem
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-block": true,
							className: "lg:pt-24",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "label",
									children: "02 / RESPONSE"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "display mt-4 text-[9vw] leading-[0.9] text-acid lg:text-[3.4vw]",
									children: "THE SOLUTION"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-6 font-mono text-sm leading-relaxed text-muted-foreground",
									children: project.solution
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						"data-arch-wrap": true,
						className: "relative border-t border-border px-5 py-20 sm:px-8 md:px-10 lg:py-28",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "label",
									children: "ARCHITECTURE"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "label",
									children: [project.architecture.length, " LAYERS"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "display mt-4 text-[13vw] leading-[0.9] lg:text-[6vw]",
								children: "ARCHITECTURE"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative mt-12 pl-10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									"data-arch-line": true,
									className: "absolute top-0 bottom-0 left-[7px] w-px bg-acid",
									"aria-hidden": true
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
									className: "space-y-8",
									children: project.architecture.map((layer, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										"data-arch": true,
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute top-2 -left-10 size-4 border-2 border-acid bg-background",
											"aria-hidden": true
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border-l-2 border-paper pl-5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "label",
												children: [
													"LAYER ",
													String(i + 1).padStart(2, "0"),
													" / ",
													layer.label
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-2 font-mono text-sm sm:text-base",
												children: layer.detail
											})]
										})]
									}, layer.label))
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "border-t border-border px-5 py-20 sm:px-8 md:px-10 lg:py-28",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "label",
								children: "RESULT"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "display mt-4 text-[13vw] leading-[0.9] lg:text-[6vw]",
								children: "RESULT"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-12 grid gap-px border border-border bg-border sm:grid-cols-3",
								children: project.results.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									"data-result": true,
									className: "bg-background p-6 lg:p-10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "display text-[10vw] leading-none text-acid lg:text-[4vw]",
										children: r.value
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "label mt-4",
										children: r.metric
									})]
								}, r.metric))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "border-t border-border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/work/$slug",
							params: { slug: next.slug },
							"data-cursor": "NEXT",
							className: "group block px-5 py-16 sm:px-8 md:px-10 lg:py-24",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "label",
								children: ["NEXT PROJECT / ", next.num]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "display mt-4 text-[14vw] leading-[0.9] transition-colors group-hover:text-acid lg:text-[7vw]",
								children: [next.title, " →"]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "display border-y border-border py-4 text-[9vw] leading-none lg:text-[5vw]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Marquee, {
							items: [
								"FRONTEND",
								"FULL STACK",
								"AI",
								"ENGINEERING"
							],
							accentEvery: 3
						})
					})
				]
			})
		]
	});
}
//#endregion
export { CaseStudy as component };
