import type { JSX } from "react";
import { BrandGithubIcon, BrandLinkedinIcon } from "@/components/brand/brand-icons";
import { Mail } from "lucide-react";
import { VynWordmark } from "@/components/brand/vyn-wordmark";
import { site } from "@/content/site";
import { Funding, PAGES, Tail } from "../shared";

/** V9 — V5's quiet center, with a larger mark and the CTA nudge under the
 *  social row. */
export default function V9(): JSX.Element {
  const year = new Date().getFullYear();
  return (
    <main className="bg-bg min-h-screen">
      <Tail />
      <footer className="border-line bg-surface relative border-t">
        <div className="neon-hairline absolute inset-x-0 -top-px" aria-hidden="true" />
        <div className="shell flex flex-col items-center gap-6 py-20 text-center">
          <VynWordmark className="h-20 w-auto" title="VYN wordmark" />
          <p className="text-muted text-sm">
            {site.name}
            <span className="text-faint mt-2 block text-[11px] tracking-[0.34em] uppercase">
              {site.tagline}
            </span>
          </p>
          <nav aria-label="Footer">
            <ul className="text-muted flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm">
              {PAGES.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className="hover:text-accent transition-colors">
                    {p.label.split(" — ")[0]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex items-center gap-3">
            {[
              { label: "Email", node: <Mail size={16} aria-hidden="true" /> },
              { label: "GitHub", node: <BrandGithubIcon size={16} aria-hidden="true" /> },
              { label: "LinkedIn", node: <BrandLinkedinIcon size={16} aria-hidden="true" /> },
            ].map((s) => (
              <li key={s.label}>
                <a
                  href="#"
                  aria-label={s.label}
                  className="border-line-strong text-muted hover:border-accent hover:text-accent inline-grid h-10 w-10 place-items-center rounded-full border transition-colors"
                >
                  {s.node}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="font-display text-ink hover:text-accent group mt-2 inline-block text-lg leading-snug transition-colors"
          >
            Have a project in mind?
            <span className="text-accent block text-sm">Write to the lab →</span>
          </a>
        </div>
        <div className="shell border-line text-faint flex items-center justify-between border-t py-5 text-[11px] tracking-[0.1em] uppercase">
          <p>
            © {year} {site.shortName}
          </p>
          <p className="font-display tracking-[0.3em]">{site.tagline}</p>
          <p>Last updated {site.lastUpdated}</p>
        </div>
        <Funding />
      </footer>
    </main>
  );
}
