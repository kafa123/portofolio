type Project = {
  title: string;
  subtitle: string;
  period: string;
  role: string;
  description: string;
  stack: string;
  image: string;
  imageAlt: string;
  caption: string;
};

const PROJECTS: Project[] = [
  {
    title: "Open MRI",
    subtitle: "Simulation platform for nurse training",
    period: "Feb 2025 to Jun 2025",
    role: "Backend developer",
    description:
      "A learning website for nurse training through interactive simulation. Admins manage simulation content, track user progress, and customize training modules.",
    stack: "Express.js, TypeORM, PostgreSQL",
    image: "/open-mri.png",
    imageAlt:
      "Open MRI database schema: users, simulations, scenarios, answers, and patient records linked across nineteen tables.",
    caption: "Database schema, nineteen tables.",
  },
  {
    title: "BROMO",
    subtitle: "Broiler farm monitoring",
    period: "Jul 2023 to Dec 2024",
    role: "Backend developer",
    description:
      "A system to monitor and manage broiler chicken farms, made of a Laravel web app and a Kotlin Android app. It collects environmental and operational data in real time, so farmers can follow conditions in each coop and keep production records.",
    stack: "Laravel, Kotlin, MySQL",
    image: "/bromo.png",
    imageAlt:
      "BROMO database schema: coops, daily records, harvests, notifications, and ammonia, temperature, and humidity sensors.",
    caption: "Database schema, eleven core tables.",
  },
];

export default function Projects() {
  return (
    <div id="projects" data-projects className="projects-stage scroll-mt-20">
      {PROJECTS.map((project) => (
        <article
          key={project.title}
          data-project-panel
          className="grid gap-8 border-t border-rule py-10 md:grid-cols-12 md:gap-10 md:py-12"
        >
          <div className="md:col-span-5">
            <h2 className="text-title font-semibold tracking-[-0.02em] text-ink">
              {project.title}
            </h2>
            <p className="mt-1 text-body text-ink-2">{project.subtitle}</p>

            <p className="mt-4 text-body text-ink-2">{project.description}</p>

            <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-rule pt-4 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-meta uppercase tracking-[0.06em] text-ink-2">
                  Period
                </dt>
                <dd className="mt-1 text-body text-ink">{project.period}</dd>
              </div>
              <div>
                <dt className="font-mono text-meta uppercase tracking-[0.06em] text-ink-2">
                  Role
                </dt>
                <dd className="mt-1 text-body text-ink">{project.role}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-mono text-meta uppercase tracking-[0.06em] text-ink-2">
                  Stack
                </dt>
                <dd className="mt-1 text-body text-ink">{project.stack}</dd>
              </div>
            </dl>
          </div>

          <figure className="md:col-span-7">
            <img
              src={project.image}
              alt={project.imageAlt}
              data-wipe
              width={2400}
              height={1350}
              loading="lazy"
              decoding="async"
              className="w-full rounded-[2px] border border-rule"
            />
            <figcaption className="mt-3 font-mono text-meta text-ink-2">
              {project.caption}
            </figcaption>
          </figure>
        </article>
      ))}
    </div>
  );
}
