import Link from "next/link";
import ThemeToggle from "./theme-toggle";

const NAV = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const LINK =
  "inline-flex min-h-14 items-center text-meta text-ink-2 transition-colors hover:text-accent hover:underline underline-offset-4";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper">
      <div className="mx-auto flex w-full max-w-[1080px] items-center justify-between gap-2 px-5 md:px-8">
        <Link
          href="#top"
          className="hidden min-h-14 items-center text-meta font-medium tracking-tight text-ink transition-colors hover:text-accent min-[360px]:inline-flex"
        >
          <span className="md:hidden">Kafabih</span>
          <span className="hidden md:inline">Nur Muhammad Kafabih</span>
        </Link>

        <div className="ml-auto flex items-center gap-1.5 min-[400px]:gap-3.5 md:gap-6">
          <nav aria-label="Main">
            <ul className="flex items-center gap-1.5 min-[400px]:gap-3.5 md:gap-7">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={LINK}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="/CV_Nur_Muhammad_Kafabih.pdf"
                  download
                  className="inline-flex min-h-14 items-center text-meta font-medium text-accent transition-colors hover:text-accent-press hover:underline hover:underline-offset-4"
                >
                  CV
                </a>
              </li>
            </ul>
          </nav>

          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-rule md:block"
          />

          <ThemeToggle />
        </div>
      </div>

      <span
        data-read-progress
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-accent"
      />
    </header>
  );
}
