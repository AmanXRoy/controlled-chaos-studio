import p1 from "@/assets/project-01.jpg";
import p2 from "@/assets/project-02.jpg";
import p3 from "@/assets/project-03.jpg";
import p4 from "@/assets/project-04.jpg";
import p5 from "@/assets/project-05.jpg";

export type Project = {
  slug: string;
  num: string;
  title: string;
  category: string;
  role: string;
  year: string;
  stack: string[];
  blurb: string;
  image: string;
  problem: string;
  solution: string;
  architecture: { label: string; detail: string }[];
  results: { metric: string; value: string }[];
};

export const projects: Project[] = [
  {
    slug: "triage-engine",
    num: "01",
    title: "Triage Engine",
    category: "AI",
    role: "Frontend Lead / AI Integration",
    year: "2025",
    stack: ["Angular", "TypeScript", "Node.js", "REST", "LLM"],
    blurb:
      "A clinician-facing triage console that streams model reasoning alongside structured patient signals.",
    image: p1,
    problem:
      "Clinicians were reading raw model output in a separate tool, then re-typing decisions into the record. Context switching cost minutes per case and lost the reasoning trail entirely.",
    solution:
      "A single console where streamed model output is bound to the same state tree as patient vitals. Every suggestion carries provenance, confidence and a one-tap accept/override that writes straight back to the record.",
    architecture: [
      { label: "CLIENT", detail: "Angular standalone components, signals, virtualised case list" },
      { label: "EDGE", detail: "Streaming proxy, token budget guard, request de-duplication" },
      { label: "MODEL", detail: "Prompt orchestration layer with structured JSON output contracts" },
      { label: "STORE", detail: "Append-only decision log — every override is auditable" },
    ],
    results: [
      { metric: "TIME TO DECISION", value: "-41%" },
      { metric: "FIRST PAINT", value: "0.9S" },
      { metric: "OVERRIDE AUDIT", value: "100%" },
    ],
  },
  {
    slug: "patient-records",
    num: "02",
    title: "Records OS",
    category: "HEALTHCARE",
    role: "Frontend Engineer",
    year: "2024",
    stack: ["Angular", "RxJS", "TypeScript", "REST APIs"],
    blurb:
      "A records platform for high-volume clinics — 40k patients, offline-tolerant, keyboard-first.",
    image: p2,
    problem:
      "The legacy records screen loaded every patient in one request and locked the browser for eight seconds. Front-desk staff kept a paper fallback.",
    solution:
      "Rebuilt the data layer around cursor pagination and an RxJS cache with optimistic writes, plus a keyboard-first command palette that replaced most navigation.",
    architecture: [
      { label: "CLIENT", detail: "Angular, RxJS store, IndexedDB write queue" },
      { label: "SYNC", detail: "Optimistic mutations, conflict resolution on reconnect" },
      { label: "API", detail: "Cursor-paginated REST with field projection" },
    ],
    results: [
      { metric: "LIST LOAD", value: "8.1S → 0.6S" },
      { metric: "PAPER FALLBACK", value: "RETIRED" },
      { metric: "BUNDLE", value: "-38%" },
    ],
  },
  {
    slug: "cloud-mesh",
    num: "03",
    title: "Cloud Mesh",
    category: "CLOUD",
    role: "Full Stack",
    year: "2024",
    stack: ["Node.js", "AWS", "Docker", "Next.js"],
    blurb:
      "Service topology explorer that renders live infrastructure dependencies as a navigable graph.",
    image: p3,
    problem:
      "Nobody could answer 'what breaks if this service goes down' without reading three dashboards and a wiki page that was already stale.",
    solution:
      "A crawler that reads deployment metadata and traces, then renders the whole mesh as an interactive graph with blast-radius highlighting.",
    architecture: [
      { label: "CRAWLER", detail: "Node worker, scheduled topology snapshots" },
      { label: "GRAPH", detail: "Adjacency store with time-travel diffing" },
      { label: "CLIENT", detail: "Next.js, canvas renderer, 4k nodes at 60fps" },
    ],
    results: [
      { metric: "INCIDENT SCOPING", value: "-55%" },
      { metric: "NODES RENDERED", value: "4,000+" },
      { metric: "SNAPSHOT DRIFT", value: "<5 MIN" },
    ],
  },
  {
    slug: "design-system",
    num: "04",
    title: "Kernel DS",
    category: "PRODUCT ENGINEERING",
    role: "Design Systems Engineer",
    year: "2023",
    stack: ["Angular", "React", "TypeScript", "Tokens"],
    blurb:
      "One token pipeline, two frameworks, eleven product teams shipping from the same primitives.",
    image: p4,
    problem:
      "Two frameworks, eleven teams, and four competing button implementations. Accessibility fixes had to be applied four times and usually weren't.",
    solution:
      "A single token source compiled to CSS custom properties, consumed by parallel Angular and React primitive layers with shared a11y test suites.",
    architecture: [
      { label: "TOKENS", detail: "Single JSON source → CSS vars, theme contracts" },
      { label: "PRIMITIVES", detail: "Angular + React layers, identical public API" },
      { label: "CI", detail: "Visual regression and axe audits gate every merge" },
    ],
    results: [
      { metric: "DUPLICATE COMPONENTS", value: "-72%" },
      { metric: "A11Y VIOLATIONS", value: "0 GATED" },
      { metric: "TEAMS ONBOARDED", value: "11" },
    ],
  },
  {
    slug: "web-lab",
    num: "05",
    title: "Web Lab",
    category: "WEB APPLICATIONS",
    role: "Creative Engineer",
    year: "2023",
    stack: ["TypeScript", "GSAP", "WebGL", "Vite"],
    blurb:
      "An ongoing lab of motion experiments — scroll choreography, clip reveals, cursor physics.",
    image: p5,
    problem:
      "Motion work kept getting rebuilt from scratch per project, and performance regressions only showed up after launch.",
    solution:
      "A reusable animation utility layer with a documented motion hierarchy, plus a frame-budget harness that fails the build when a scene drops below target.",
    architecture: [
      { label: "UTILS", detail: "Composable timeline factories, scroll primitives" },
      { label: "BUDGET", detail: "Automated frame-time harness in CI" },
      { label: "DOCS", detail: "Live playground per primitive" },
    ],
    results: [
      { metric: "REUSE", value: "9 PROJECTS" },
      { metric: "FRAME BUDGET", value: "16MS HELD" },
      { metric: "SETUP TIME", value: "-80%" },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
