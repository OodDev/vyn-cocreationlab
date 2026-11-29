import type { JSX } from "react";
import { Mail } from "lucide-react";
import { VynWordmark } from "@/components/brand/vyn-wordmark";
import { mailtoHref, site } from "@/content/site";
import { Funding, PAGES, Tail } from "../shared";

const DESCR: Record<string, string> = {
  "/": "Portfolio overview",
  "/projects/": "Selected work",
  "/about/": "The lab",
  "/#faqs": "Answers before you ask",
};

/** V6 — Link ledger: numbered rows, then a big contact line. */
export default function V6(): JSX.Element {
  const year = new Date().getFullYear();
  return (
    <main className="bg-bg min-h-screen">
      <Tail />
      <footer className="border-line bg-surface relative border-t">
        <div className="neon-hairline absolute inset-x-0 -top-px" aria-hidden="true" />
        <div className="shell grid gap-12 py-14 md:grid-cols-[0.9fr_1.3fr]">
          <div className="flex flex-col justify-between gap-8">
            <VynWordmark className="h-9 w-auto" title="VYN wordmark" />
            <p className="text-muted text-sm">
              {site.name}
              <span className="text-faint mt-2 block text-[11px] tracking-[0.34em] uppercase">
                {site.tagline}
              </span>
            </p>
            <p className="text-accent-2 flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase">
              <span className="bg-accent-2 h-1.5 w-1.5 rounded-full" aria-hidden="true" />
              Open for new projects
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-faint mb-2 text-[11px] tracking-[0.3em] uppercase">Index</h2>
            <ul>
              {PAGES.map((p, i) => (
                <li key={p.href}>
                  <a
                    href={p.href}
                    className="border-line hover:border-accent/60 group flex items-baseline gap-5 border-t py-3.5 transition-colors"
                  >
                    <span className="text-faint w-7 text-[11px] tracking-[0.2em]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-ink group-hover:text-accent text-lg transition-colors">
                      {p.label.split(" — ")[0]}
                    </span>
                    <span className="text-muted ml-auto text-right text-xs">
                      {DESCR[p.href] ?? ""}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="border-line border-t" aria-hidden="true" />
          </nav>
        </div>

        <div className="shell flex flex-col gap-4 border-t border-line py-10 sm:flex-row sm:items-end sm:justify-between">
          <a
            href={mailtoHref()}
            className="font-display text-ink hover:text-accent group inline-flex items-center gap-3 text-2xl transition-colors md:text-4xl"
          >
            <Mail size={20} className="text-accent shrink-0" aria-hidden="true" />
            <span className="break-all">{site.email}</span>
            <span className="text-accent opacity-0 transition-opacity group-hover:opacity-100">
              →
            </span>
          </a>
          <p className="text-faint text-xs">Usually answers within two days</p>
        </div>

        <div className="shell border-line text-faint flex flex-col gap-2 border-t py-5 text-[11px] tracking-[0.1em] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Last updated {site.lastUpdated}</p>
        </div>
        <Funding />
      </footer>
    </main>
  );
}
