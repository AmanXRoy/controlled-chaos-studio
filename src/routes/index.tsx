import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Cursor } from "@/components/Cursor";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Marquee } from "@/components/Marquee";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Work } from "@/components/sections/Work";
import { Exploring } from "@/components/sections/Exploring";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

const title = "AMAN ROY — Frontend Engineer";
const description =
  "Portfolio of AMAN ROY, an Angular-deep frontend engineer in India moving into full-stack systems and applied AI. Selected work, experience and case studies.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="grain min-h-screen">
      <SmoothScroll />
      <Cursor />
      {/* <Nav /> */}
      <main>
        <Hero />
        <div className="label border-y border-border py-3">
          <Marquee
            items={["HTML", "CSS", "JAVASCRIPT", "REACT", "NEXT.JS", "ANGULAR", "TYPESCRIPT", "NODE.JS", "DESIGN SYSTEMS"]}
            separator="/"
            speed="slow"
            accentEvery={4}
          />
        </div>
        <About />
        <Skills />
        <Experience />
        {/* <Work /> */}
        <Exploring />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
