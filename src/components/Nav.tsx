import { Link } from "@tanstack/react-router";

const links = [
  { label: "ABOUT", href: "#about" },
  { label: "SKILLS", href: "#skills" },
  { label: "WORK", href: "#work" },
  { label: "CONTACT", href: "#contact" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
      <nav
        aria-label="Primary"
        className="flex items-center justify-between px-5 py-4 sm:px-8 md:px-10"
      >
        <Link to="/" className="label !text-paper !tracking-[0.3em] hover:!text-acid">
          AMN.ROY
        </Link>
        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="label !text-paper hover:!text-acid">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="label !text-paper hover:!text-acid">
          AVAILABLE →
        </a>
      </nav>
    </header>
  );
}
