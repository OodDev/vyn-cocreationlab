import type { JSX } from "react";
import { BrandGithubIcon, BrandLinkedinIcon } from "@/components/brand/brand-icons";
import { Mail } from "lucide-react";
import { VynWordmark } from "@/components/brand/vyn-wordmark";
import { site } from "@/content/site";
import { Funding, PAGES, Tail } from "../shared";

/** V7 — Centered index: V5's symmetry, V1's grouped link columns underneath. */
export default function V7(): JSX.Element {
  const year = new Date().getFullYear();
  return (
    <main className="bg-bg min-h-screen">
      <Tail />
      <footer className="border-line bg-surface relative border-t">
        <div className="neon-hairline absolute inset-x-0 -top-px" aria-hidden="true" />

        <div className="shell flex flex-col items-center gap-4 pt-16 pb-10 text-center">
          <VynWordmark className="h-10 w-auto" title="VYN wordmark" />
          <p className="text-muted text-sm">
            {site.name}
            <span className="text-faint mt-1.5 block text-[11px] tracking-[0.34em] uppercase">
              {site.tagline}
            </span>
          </p>
        </div>

        <div className="shell border-line border-t">
          <div className="mx-auto grid max-w-5xl gap-10 py-12 sm:grid-cols-2 md:grid-cols-3">
            <nav aria-label="Footer">
              <h2 className="kicker text-accent-2 text-center sm:text-left">Pages</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {PAGES.map((p) => (
                  <li key={p.href} className="sm:text-left">
                    <a
                      href={p.href}
                      className="text-muted hover:text-accent block py-1 transition-colors"
                    >
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2 className="kicker text-accent-2 text-center sm:text-left">Connect</h2>
              <ul className="mt-4 space-y-2 text-sm">
                <li className="sm:text-left">
                  <a
                    href="#"
                    className="text-muted hover:text-accent inline-flex items-center gap-2 transition-colors"
                  >
                    <Mail size={15} aria-hidden="true" /> Write an email
                  </a>
                </li>
                <li className="sm:text-left">
                  <a
                    href="#"
                    className="text-muted hover:text-accent inline-flex items-center gap-2 transition-colors"
                  >
                    <BrandGithubIcon size={15} aria-hidden="true" /> GitHub
                  </a>
                </li>
                <li className="sm:text-left">
                  <a
                    href="#"
                    className="text-muted hover:text-accent inline-flex items-center gap-2 transition-colors"
                  >
                    <BrandLinkedinIcon size={15} aria-hidden="true" /> LinkedIn
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="kicker text-accent-2 text-center sm:text-left">Start</h2>
              <a
                href="#"
                className="font-display text-ink hover:text-accent mt-4 block text-lg leading-snug transition-colors sm:mt-4"
              >
                Have a project in mind?
                <span className="text-accent block text-sm">Write to the lab →</span>
              </a>
            </div>
          </div>
        </div>

        <div className="shell border-line text-faint flex flex-col gap-2 border-t py-5 text-[11px] tracking-[0.1em] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.shortName}
          </p>
          <p className="font-display sm:mx-auto tracking-[0.3em] uppercase">{site.tagline}</p>
          <p>Last updated {site.lastUpdated}</p>
        </div>
        <Funding />
      </footer>
    </main>
  );
}
