import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { L as notFound, _ as Link, f as createRouter, g as createRootRouteWithContext, h as createFileRoute, l as Scripts, m as lazyRouteComponent, p as Outlet, u as HeadContent, v as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BQ1DJ0cY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var styles_default = "/assets/styles-CRBLzKhk.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$2 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "AMN ROY — Frontend Engineer → Full Stack & AI" },
			{
				name: "description",
				content: "Portfolio of AMN ROY — frontend engineer building product surfaces, moving into full-stack systems and applied AI."
			},
			{
				name: "author",
				content: "AMN ROY"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$2.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
var $$splitComponentImporter$1 = () => import("./routes-Bhim6AYe.mjs");
var title = "AMAN ROY — Frontend Engineer";
var description = "Portfolio of AMAN ROY, an Angular-deep frontend engineer in India moving into full-stack systems and applied AI. Selected work, experience and case studies.";
var Route$1 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title },
		{
			name: "description",
			content: description
		},
		{
			property: "og:title",
			content: title
		},
		{
			property: "og:description",
			content: description
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var projects = [
	{
		slug: "triage-engine",
		num: "01",
		title: "Triage Engine",
		category: "AI",
		role: "Frontend Lead / AI Integration",
		year: "2025",
		stack: [
			"Angular",
			"TypeScript",
			"Node.js",
			"REST",
			"LLM"
		],
		blurb: "A clinician-facing triage console that streams model reasoning alongside structured patient signals.",
		image: "/assets/project-01-B9Ioav0X.jpg",
		problem: "Clinicians were reading raw model output in a separate tool, then re-typing decisions into the record. Context switching cost minutes per case and lost the reasoning trail entirely.",
		solution: "A single console where streamed model output is bound to the same state tree as patient vitals. Every suggestion carries provenance, confidence and a one-tap accept/override that writes straight back to the record.",
		architecture: [
			{
				label: "CLIENT",
				detail: "Angular standalone components, signals, virtualised case list"
			},
			{
				label: "EDGE",
				detail: "Streaming proxy, token budget guard, request de-duplication"
			},
			{
				label: "MODEL",
				detail: "Prompt orchestration layer with structured JSON output contracts"
			},
			{
				label: "STORE",
				detail: "Append-only decision log — every override is auditable"
			}
		],
		results: [
			{
				metric: "TIME TO DECISION",
				value: "-41%"
			},
			{
				metric: "FIRST PAINT",
				value: "0.9S"
			},
			{
				metric: "OVERRIDE AUDIT",
				value: "100%"
			}
		]
	},
	{
		slug: "patient-records",
		num: "02",
		title: "Records OS",
		category: "HEALTHCARE",
		role: "Frontend Engineer",
		year: "2024",
		stack: [
			"Angular",
			"RxJS",
			"TypeScript",
			"REST APIs"
		],
		blurb: "A records platform for high-volume clinics — 40k patients, offline-tolerant, keyboard-first.",
		image: "/assets/project-02-DWaaVeBU.jpg",
		problem: "The legacy records screen loaded every patient in one request and locked the browser for eight seconds. Front-desk staff kept a paper fallback.",
		solution: "Rebuilt the data layer around cursor pagination and an RxJS cache with optimistic writes, plus a keyboard-first command palette that replaced most navigation.",
		architecture: [
			{
				label: "CLIENT",
				detail: "Angular, RxJS store, IndexedDB write queue"
			},
			{
				label: "SYNC",
				detail: "Optimistic mutations, conflict resolution on reconnect"
			},
			{
				label: "API",
				detail: "Cursor-paginated REST with field projection"
			}
		],
		results: [
			{
				metric: "LIST LOAD",
				value: "8.1S → 0.6S"
			},
			{
				metric: "PAPER FALLBACK",
				value: "RETIRED"
			},
			{
				metric: "BUNDLE",
				value: "-38%"
			}
		]
	},
	{
		slug: "cloud-mesh",
		num: "03",
		title: "Cloud Mesh",
		category: "CLOUD",
		role: "Full Stack",
		year: "2024",
		stack: [
			"Node.js",
			"AWS",
			"Docker",
			"Next.js"
		],
		blurb: "Service topology explorer that renders live infrastructure dependencies as a navigable graph.",
		image: "/assets/project-03-Bt386V1J.jpg",
		problem: "Nobody could answer 'what breaks if this service goes down' without reading three dashboards and a wiki page that was already stale.",
		solution: "A crawler that reads deployment metadata and traces, then renders the whole mesh as an interactive graph with blast-radius highlighting.",
		architecture: [
			{
				label: "CRAWLER",
				detail: "Node worker, scheduled topology snapshots"
			},
			{
				label: "GRAPH",
				detail: "Adjacency store with time-travel diffing"
			},
			{
				label: "CLIENT",
				detail: "Next.js, canvas renderer, 4k nodes at 60fps"
			}
		],
		results: [
			{
				metric: "INCIDENT SCOPING",
				value: "-55%"
			},
			{
				metric: "NODES RENDERED",
				value: "4,000+"
			},
			{
				metric: "SNAPSHOT DRIFT",
				value: "<5 MIN"
			}
		]
	},
	{
		slug: "design-system",
		num: "04",
		title: "Kernel DS",
		category: "PRODUCT ENGINEERING",
		role: "Design Systems Engineer",
		year: "2023",
		stack: [
			"Angular",
			"React",
			"TypeScript",
			"Tokens"
		],
		blurb: "One token pipeline, two frameworks, eleven product teams shipping from the same primitives.",
		image: "/assets/project-04-CoBnFcUE.jpg",
		problem: "Two frameworks, eleven teams, and four competing button implementations. Accessibility fixes had to be applied four times and usually weren't.",
		solution: "A single token source compiled to CSS custom properties, consumed by parallel Angular and React primitive layers with shared a11y test suites.",
		architecture: [
			{
				label: "TOKENS",
				detail: "Single JSON source → CSS vars, theme contracts"
			},
			{
				label: "PRIMITIVES",
				detail: "Angular + React layers, identical public API"
			},
			{
				label: "CI",
				detail: "Visual regression and axe audits gate every merge"
			}
		],
		results: [
			{
				metric: "DUPLICATE COMPONENTS",
				value: "-72%"
			},
			{
				metric: "A11Y VIOLATIONS",
				value: "0 GATED"
			},
			{
				metric: "TEAMS ONBOARDED",
				value: "11"
			}
		]
	},
	{
		slug: "web-lab",
		num: "05",
		title: "Web Lab",
		category: "WEB APPLICATIONS",
		role: "Creative Engineer",
		year: "2023",
		stack: [
			"TypeScript",
			"GSAP",
			"WebGL",
			"Vite"
		],
		blurb: "An ongoing lab of motion experiments — scroll choreography, clip reveals, cursor physics.",
		image: "/assets/project-05-Dvbe6eu_.jpg",
		problem: "Motion work kept getting rebuilt from scratch per project, and performance regressions only showed up after launch.",
		solution: "A reusable animation utility layer with a documented motion hierarchy, plus a frame-budget harness that fails the build when a scene drops below target.",
		architecture: [
			{
				label: "UTILS",
				detail: "Composable timeline factories, scroll primitives"
			},
			{
				label: "BUDGET",
				detail: "Automated frame-time harness in CI"
			},
			{
				label: "DOCS",
				detail: "Live playground per primitive"
			}
		],
		results: [
			{
				metric: "REUSE",
				value: "9 PROJECTS"
			},
			{
				metric: "FRAME BUDGET",
				value: "16MS HELD"
			},
			{
				metric: "SETUP TIME",
				value: "-80%"
			}
		]
	}
];
var getProject = (slug) => projects.find((p) => p.slug === slug);
var $$splitComponentImporter = () => import("./work._slug-CzsUo3lK.mjs");
var Route = createFileRoute("/work/$slug")({
	loader: ({ params }) => {
		const project = getProject(params.slug);
		if (!project) throw notFound();
		return { project };
	},
	head: ({ loaderData }) => {
		if (!loaderData) return { meta: [{ title: "Unavailable" }, {
			name: "robots",
			content: "noindex"
		}] };
		const p = loaderData.project;
		const title = `${p.title} — ${p.category} case study / AMN ROY`;
		const description = p.blurb;
		return { meta: [
			{ title },
			{
				name: "description",
				content: description
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: description
			},
			{
				property: "og:type",
				content: "article"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		] };
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$1.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$2
	}),
	WorkSlugRoute: Route.update({
		id: "/work/$slug",
		path: "/work/$slug",
		getParentRoute: () => Route$2
	})
};
var routeTree = Route$2._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { Route as n, projects as r, router_exports as t };
