import type { Metadata } from "next";
import ExternalLink from "@/components/ExternalLink";
import { RESUMES } from "@/data/site";

export const metadata: Metadata = {
  title: "Resume",
  description: "Angelina's code and design resumes.",
};

export default function Resume() {
  return (
    <main id="main" className="site-container pb-24 pt-12 md:pt-[100px]">
      <h1 className="page-title">Resume</h1>

      <ul className="mt-14 border-t border-line">
        {RESUMES.map((r) => (
          <li
            key={r.href}
            className="flex flex-col gap-3 border-b border-line py-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h2 className="card-title">{r.title}</h2>
              <p className="text-base text-muted">{r.detail}</p>
            </div>
            <div className="flex gap-6 text-base">
              <ExternalLink href={r.href} className="text-link">
                View PDF<span className="sr-only">: {r.title}</span>
              </ExternalLink>
              <a href={r.href} download={r.file} className="text-link">
                Download<span className="sr-only"> {r.title}</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
