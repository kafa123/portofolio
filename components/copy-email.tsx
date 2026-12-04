"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  email: string;
};

export default function CopyEmail({ email }: Props) {
  const [status, setStatus] = useState("");
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) {
        window.clearTimeout(timer.current);
      }
    };
  }, []);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Address copied.");
    } catch {
      setStatus("Copy failed. Select the address and copy it manually.");
    }

    if (timer.current !== null) {
      window.clearTimeout(timer.current);
    }

    timer.current = window.setTimeout(() => setStatus(""), 5000);
  }

  return (
    <div className="mt-8 border-t border-rule pt-6">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <a
          href={`mailto:${email}`}
          className="inline-flex min-h-11 items-center break-words font-mono text-lead text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
        >
          {email}
        </a>

        <button
          type="button"
          onClick={copyAddress}
          className="inline-flex min-h-11 items-center rounded-[2px] border border-rule px-4 text-body text-ink transition-colors hover:border-ink"
        >
          Copy address
        </button>
      </div>

      <p
        aria-live="polite"
        className="mt-3 min-h-6 font-mono text-meta text-ink-2"
      >
        {status}
      </p>
    </div>
  );
}
