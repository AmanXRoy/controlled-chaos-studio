import { Marquee } from "@/components/Marquee";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border">
      <div className="display border-b border-border py-4 text-[9vw] leading-none lg:text-[5vw]">
        <Marquee
          items={["FRONTEND", "FULL STACK", "AI", "ENGINEERING"]}
          accentEvery={3}
          speed="normal"
        />
      </div>

      <div className="grid grid-cols-2 gap-y-10 px-5 py-12 sm:px-8 md:grid-cols-4 md:px-10 lg:py-20">
        <div className="col-span-2">
          <p className="display text-[16vw] leading-[0.85] lg:text-[8vw]">
            AMN
            <br />
            <span className="outline-type">ROY</span>
          </p>
        </div>
        <div>
          <p className="label">LOCATION</p>
          <p className="mt-2 font-mono text-sm">KOLKATA, INDIA</p>
          <p className="label mt-6">AVAILABILITY</p>
          <p className="mt-2 font-mono text-sm text-acid">OPEN — FULL TIME / CONTRACT</p>
        </div>
        <div>
          <p className="label">ELSEWHERE</p>
          <ul className="mt-2 space-y-2 font-mono text-sm">
            {[
              ["GITHUB", "https://github.com/"],
              ["LINKEDIN", "https://linkedin.com/"],
              ["EMAIL", "mailto:hello@amnroy.dev"],
            ].map(([label, href]) => (
              <li key={label}>
                <a
                  href={href}
                  target={href!.startsWith("http") ? "_blank" : undefined}
                  rel={href!.startsWith("http") ? "noreferrer" : undefined}
                  className="hover:text-acid"
                >
                  {label} →
                </a>
              </li>
            ))}
          </ul>
          <p className="label mt-6">© {year}</p>
        </div>
      </div>

      <div className="flex justify-between border-t border-border px-5 py-4 sm:px-8 md:px-10">
        <span className="label">BUILT WITH TYPESCRIPT / GSAP / TAILWIND</span>
        <span className="label">NO TEMPLATES WERE HARMED</span>
      </div>
    </footer>
  );
}
