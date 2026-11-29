import type { JSX } from "react";

export default function FooterLab(): JSX.Element {
  return (
    <main className="bg-bg shell grid min-h-screen content-center gap-4 py-20">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
        <a key={n} href={`/footer-lab/v${n}`} className="text-accent text-lg hover:underline">
          Footer variation {n}
        </a>
      ))}
    </main>
  );
}
