import Link from "next/link";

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
      <div className="mx-auto flex w-full max-w-[1080px] items-center justify-between gap-4 px-5 md:px-8">
        <Link
          href="#top"
          className="inline-flex min-h-14 items-center text-meta font-medium tracking-tight text-ink transition-colors hover:text-accent"
        >
          <span className="md:hidden">Kafabih</span>
          <span className="hidden md:inline">Nur Muhammad Kafabih</span>
        </Link>

        <nav aria-label="Main">
          <ul className="flex items-center gap-1.5 min-[360px]:gap-3.5 md:gap-7">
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
                className={`${LINK} min-w-11 justify-center font-medium text-accent`}
              >
                CV
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <span
        data-read-progress
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-accent"
      />
    </header>
  );
}
