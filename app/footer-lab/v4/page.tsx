import type { JSX } from "react";
import { BrandGithubIcon, BrandLinkedinIcon } from "@/components/brand/brand-icons";
import { Mail } from "lucide-react";
import { VynWordmark } from "@/components/brand/vyn-wordmark";
import { site } from "@/content/site";
import { Funding, PAGES, Tail } from "../shared";

/** V4 — Split CTA: loud invitation left, quiet link columns right. */
export default function V4(): JSX.Element {
  const year = new Date().getFullYear();
  return (
    <main className="bg-bg min-h-screen">
      <Tail />
      <footer className="border-line bg-surface relative border-t">
        <div className="neon-hairline absolute inset-x-0 -top-px" aria-hidden="true" />
        <div className="shell grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_0.8fr]">
          <div>
            <VynWordmark className="h-9 w-auto" title="VYN wordmark" />
            <h2 className="font-display text-ink mt-6 max-w-sm text-3xl leading-[1.1] tracking-tight">
              Let&rsquo;s build something
              <span className="text-accent"> worth keeping.</span>
            </h2>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#"
                className="bg-accent text-bg shadow-glow hover:bg-ink inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                <Mail size={16} aria-hidden="true" /> Start a project
              </a>
              <a
                href="#"
                aria-label="GitHub"
                className="border-line-strong text-muted hover:border-accent hover:text-accent inline-grid h-10 w-10 place-items-center rounded-full border transition-colors"
              >
                <BrandGithubIcon size={16} aria-hidden="true" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="border-line-strong text-muted hover:border-accent hover:text-accent inline-grid h-10 w-10 place-items-center rounded-full border transition-colors"
              >
                <BrandLinkedinIcon size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <nav aria-label="Footer">
            <h2 className="kicker text-accent-2">Navigate</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {PAGES.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className="text-muted hover:text-accent transition-colors">
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="kicker text-accent-2">Studio</h2>
            <p className="text-muted mt-5 text-sm leading-relaxed">
              {site.name}
              <span className="text-faint mt-2 block text-[11px] tracking-[0.3em] uppercase">
                {site.tagline}
              </span>
            </p>
            <p className="text-faint mt-4 text-xs">{site.location}</p>
          </div>
        </div>
        <div className="shell border-line text-faint grid gap-2 border-t py-5 text-[11px] tracking-[0.1em] sm:grid-cols-3 sm:items-center">
          <p>
            © {year} {site.name}
          </p>
          <p className="font-display text-faint/80 text-center tracking-[0.3em] uppercase">
            {site.tagline}
          </p>
          <p className="sm:text-right">Last updated {site.lastUpdated}</p>
        </div>
        <Funding />
      </footer>
    </main>
  );
}
