import type { JSX } from "react";
import { BrandGithubIcon, BrandLinkedinIcon } from "@/components/brand/brand-icons";
import { Mail } from "lucide-react";
import { VynWordmark } from "@/components/brand/vyn-wordmark";
import { site } from "@/content/site";
import { Funding, PAGES, Tail } from "../shared";

/** V2 — Oversized wordmark: flat nav bar on top, the brand owns the base.
 *  With the CTA nudge from V1 parked beside the mark. */
export default function V2(): JSX.Element {
  const year = new Date().getFullYear();
  return (
    <main className="bg-bg min-h-screen">
      <Tail />
      <footer className="border-line bg-surface relative overflow-hidden border-t">
        <div className="neon-hairline absolute inset-x-0 -top-px" aria-hidden="true" />

        <div className="shell border-line flex flex-wrap items-center gap-x-10 gap-y-4 border-b py-6">
          <div className="flex items-center gap-4">
            <VynWordmark className="h-7 w-auto" title="VYN wordmark" />
            <span className="font-display text-faint hidden text-[10px] tracking-[0.34em] uppercase sm:block">
              {site.tagline}
            </span>
          </div>
          <nav aria-label="Footer" className="ml-auto">
            <ul className="text-muted flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              {PAGES.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className="hover:text-accent transition-colors">
                    {p.label.split(" — ")[0]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex items-center gap-2">
            {[
              { label: "Email", node: <Mail size={15} aria-hidden="true" /> },
              { label: "GitHub", node: <BrandGithubIcon size={15} aria-hidden="true" /> },
              { label: "LinkedIn", node: <BrandLinkedinIcon size={15} aria-hidden="true" /> },
            ].map((s) => (
              <li key={s.label}>
                <a
                  href="#"
                  aria-label={s.label}
                  className="border-line-strong text-muted hover:border-accent hover:text-accent inline-grid h-9 w-9 place-items-center rounded-full border transition-colors"
                >
                  {s.node}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="shell grid items-end gap-8 pt-8 pb-4 lg:grid-cols-[2.2fr_1fr] lg:gap-10">
          <div>
            <VynWordmark className="h-auto w-full" title="VYN wordmark" />
            <p className="text-faint mt-2 text-center text-[11px] tracking-[0.34em] uppercase">
              {site.name}
            </p>
          </div>
          <div className="border-line/0 lg:border-line lg:border-l lg:pb-12 lg:pl-10">
            <h2 className="text-faint text-[11px] tracking-[0.3em] uppercase">Start</h2>
            <a
              href="#"
              className="font-display text-ink hover:text-accent mt-3 block text-xl leading-snug transition-colors md:text-2xl"
            >
              Have a project in mind?
              <span className="text-accent mt-1 flex items-center gap-2 text-sm">
                Write to the lab <span aria-hidden="true">→</span>
              </span>
            </a>
          </div>
        </div>

        <div className="shell border-line text-faint flex flex-wrap items-center justify-between gap-2 border-t py-5 text-[11px] tracking-[0.12em] uppercase">
          <p>
            © {year} {site.shortName}
          </p>
          <p>Last updated {site.lastUpdated}</p>
        </div>
        <Funding />
      </footer>
    </main>
  );
}
