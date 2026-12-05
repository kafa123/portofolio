import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FileDown } from "lucide-react";
import CopyEmail from "./copy-email";
import SectionLabel from "./section-label";

const EMAIL = "123kafabih@gmail.com";

const LINKS = [
  {
    label: "GitHub",
    value: "github.com/kafa123",
    href: "https://github.com/kafa123",
    Icon: FaGithub,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/nur-muhammad-kafabih",
    href: "https://www.linkedin.com/in/nur-muhammad-kafabih/",
    Icon: FaLinkedinIn,
  },
  {
    label: "CV",
    value: "Download PDF",
    href: "/CV_Nur_Muhammad_Kafabih.pdf",
    Icon: FileDown,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      data-contact
      className="relative border-t border-rule"
    >
      <span
        data-contact-shade
        aria-hidden="true"
        className="contact-shade absolute inset-0 opacity-0"
      />

      <div
        data-contact-content
        className="relative z-10 mx-auto w-full max-w-[1080px] px-5 py-16 md:px-8 md:py-24"
      >
        <SectionLabel id="contact-title" number="06">
          Contact
        </SectionLabel>

        <div className="grid gap-10 pt-10 md:grid-cols-12 md:gap-8 md:pt-14">
          <div className="md:col-span-7">
            <p
              data-contact-title
              className="max-w-[22ch] text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink"
            >
              I&apos;m looking for opportunities.
            </p>
            <p className="mt-4 max-w-[46ch] text-body text-ink-2">
              Email is the best way to reach me.
            </p>

            <CopyEmail email={EMAIL} />
          </div>

          <dl className="border-t border-rule md:col-span-5 md:border-t-0 md:pl-8">
            {LINKS.map(({ label, value, href, Icon }) => (
              <div
                key={label}
                className="grid grid-cols-[5.5rem_1fr] items-baseline gap-4 border-b border-rule py-4 first:pt-0"
              >
                <dt className="font-mono text-meta uppercase tracking-[0.06em] text-ink-2">
                  {label}
                </dt>
                <dd className="min-w-0">
                  <a
                    href={href}
                    {...(label === "CV" ? { download: true } : {})}
                    {...(href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="group flex min-h-11 items-center gap-2.5 break-words text-body text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-ink-2 transition-colors group-hover:text-accent"
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 break-words">{value}</span>
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
