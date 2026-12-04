import SectionLabel from "./section-label";

const ROWS = [
  {
    kind: "Experience",
    period: "Aug 2025 to Feb 2026",
    place: "PT Hino Motors Manufacturing Indonesia",
    role: "Backend developer, internship",
    detail:
      "Built the backend for the returnable package inventory system, covering the inbound, outbound, and stock monitoring modules.",
    note: null,
  },
  {
    kind: "Education",
    period: null,
    place: "Universitas Gadjah Mada",
    role: "Software Engineering",
    detail: null,
    note: "GPA 3.84 / 4.00",
  },
];

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-rule">
      <div
        data-parallax
        className="mx-auto w-full max-w-[1080px] px-5 py-10 md:px-8 md:py-12"
      >
        <SectionLabel id="experience-title" number="04">
          Experience and education
        </SectionLabel>

        <div className="mt-2">
          {ROWS.map((row) => (
            <div
              key={row.place}
              className="grid gap-3 border-t border-rule py-8 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-3">
                <p className="font-mono text-meta uppercase tracking-[0.06em] text-ink-2">
                  {row.kind}
                </p>
                {row.period ? (
                  <p className="mt-1 font-mono text-meta text-ink">{row.period}</p>
                ) : null}
              </div>

              <div className="md:col-span-9">
                <h3 className="text-lead font-medium text-ink">{row.place}</h3>
                <p className="mt-1 text-body text-ink-2">{row.role}</p>
                {row.detail ? (
                  <p className="mt-4 max-w-[62ch] text-body text-ink-2">
                    {row.detail}
                  </p>
                ) : null}
                {row.note ? (
                  <p className="mt-2 font-mono text-meta text-ink">{row.note}</p>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
