import SectionLabel from "./section-label";

const GROUPS = [
  {
    label: "Languages",
    items: ["C#", "PHP", "Kotlin"],
  },
  {
    label: "Frameworks",
    items: [
      "ASP.NET Core",
      "Entity Framework Core",
      "Laravel",
      "Next.js",
      "TypeORM",
    ],
  },
  {
    label: "Databases",
    items: ["SQL Server", "MySQL", "PostgreSQL", "Firebase"],
  },
  {
    label: "Game development",
    items: ["Unity 2D", "Unreal Engine 5 (Blueprint)"],
  },
  {
    label: "Spoken",
    items: ["Indonesian", "Javanese", "English (beginner)"],
  },
];

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-rule">
      <div
        data-parallax
        className="mx-auto w-full max-w-[1080px] px-5 py-10 md:px-8 md:py-12"
      >
        <SectionLabel id="skills-title" number="05">
          Skills
        </SectionLabel>

        <dl className="mt-2">
          {GROUPS.map((group) => (
            <div
              key={group.label}
              className="grid gap-2 border-t border-rule py-5 md:grid-cols-12 md:gap-8"
            >
              <dt className="font-mono text-meta uppercase tracking-[0.06em] text-ink-2 md:col-span-3">
                {group.label}
              </dt>
              <dd className="text-body text-ink md:col-span-9">
                {group.items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
