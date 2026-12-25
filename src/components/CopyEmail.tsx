"use client";

import { EMAIL } from "@/data/site";
import { useCopyEmail } from "./useCopyEmail";

/** Big email address with a Copy button. */
export default function CopyEmail() {
  const { copied, copy } = useCopyEmail();

  return (
    <div className="flex flex-wrap items-center gap-4">
      <a
        href={`mailto:${EMAIL}`}
        className="break-all font-display text-[26px] font-black leading-tight tracking-[-0.02em] hover:underline underline-offset-4 md:text-[32px]"
      >
        {EMAIL}
      </a>
      <button
        type="button"
        onClick={copy}
        className="rounded-full border border-line px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-ink"
      >
        {copied ? "Copied!" : "Copy"}
        <span className="sr-only"> email address</span>
      </button>
      <p role="status" className="sr-only">
        {copied ? "Email address copied to clipboard" : ""}
      </p>
    </div>
  );
}
