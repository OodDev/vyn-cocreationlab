import type { JSX } from "react";
import { VynWordmark } from "@/components/brand/vyn-wordmark";
import { site } from "@/content/site";
import { ConnectList, Funding, PAGES, Tail } from "../shared";

/** V3 — Console: boxed surface card, monospace-ish labels, status line. */
export default function V3(): JSX.Element {
  const year = new Date().getFullYear();
  return (
    <main className="bg-bg min-h-screen pb-10">
      <Tail />
      <footer className="pt-10">
        <div className="border-line bg-surface shell relative rounded-2xl border">
          <span
            className="border-accent absolute -top-px -left-px h-4 w-4 rounded-tl-2xl border-t border-l"
            aria-hidden="true"
          />
          <span
            className="border-accent absolute -top-px -right-px h-4 w-4 rounded-tr-2xl border-t border-r"
            aria-hidden="true"
          />
          <div className="grid gap-10 p-8 md:grid-cols-[1.1fr_1fr_1fr] md:p-10">
            <div>
              <VynWordmark className="h-8 w-auto" title="VYN wordmark" />
              <p className="text-muted mt-4 text-sm">{site.name}</p>
              <p className="font-display text-faint mt-1 text-[10px] tracking-[0.34em] uppercase">
                {site.tagline}
              </p>
              <p className="text-accent-2 mt-6 flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase">
                <span className="bg-accent-2 h-1.5 w-1.5 rounded-full" aria-hidden="true" />
                Open for new projects
              </p>
            </div>
            <nav aria-label="Footer">
              <h2 className="text-faint text-[11px] tracking-[0.3em] uppercase">Index</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {PAGES.map((p) => (
                  <li key={p.href}>
                    <a
                      href={p.href}
                      className="text-muted hover:text-accent group inline-flex gap-2 transition-colors"
                    >
                      <span className="text-accent/60 group-hover:text-accent">›</span>
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2 className="text-faint text-[11px] tracking-[0.3em] uppercase">Channels</h2>
              <ConnectList />
            </div>
          </div>
          <div className="border-line text-faint flex flex-wrap items-center justify-between gap-2 border-t px-8 py-4 text-[11px] tracking-[0.12em] uppercase md:px-10">
            <p>
              © {year} {site.shortName} — all rights reserved
            </p>
            <p className="text-faint/80">build {site.lastUpdated}</p>
          </div>
        </div>
        <Funding />
      </footer>
    </main>
  );
}
