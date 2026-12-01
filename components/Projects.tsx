"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";

type Kind = "backend" | "fullstack" | "frontend" | "mobile" | "game";

type Project = {
  title: string;
  role: string;
  period: string;
  description: string;
  stack: string[];
  kind: Kind;
  href?: string; // isi link demo atau repo kalau ada, tombolnya muncul otomatis
  image?: string; // path gambar di folder public, misalnya "/projects/hino.png"
};

// Nama class ditulis utuh supaya terbaca oleh Tailwind (jangan digabung dari potongan string)
const KIND_STYLE: Record<Kind, { label: string; text: string; dot: string; hover: string }> = {
  backend: { label: "Backend", text: "text-primary", dot: "bg-primary", hover: "hover:border-primary" },
  fullstack: { label: "Fullstack", text: "text-orange", dot: "bg-orange", hover: "hover:border-orange" },
  frontend: { label: "Frontend", text: "text-cyan", dot: "bg-cyan", hover: "hover:border-cyan" },
  mobile: { label: "Mobile", text: "text-purple", dot: "bg-purple", hover: "hover:border-purple" },
  game: { label: "Game", text: "text-pink", dot: "bg-pink", hover: "hover:border-pink" },
};

const PROJECTS: Project[] = [
  {
    title: "Inventory Management System",
    role: "Fullstack Developer · Internship, PT Hino Motors Manufacturing Indonesia",
    period: "Aug 2025 – Feb 2026",
    description:
      "Web-based inventory management system, including returnable package monitoring. Built application features, backend logic, database integration, and system testing. Evaluated against ISO/IEC 25010 for functional suitability, performance efficiency, and maintainability.",
    stack: ["ASP.NET Core", "C#", "SQL Server"],
    kind: "fullstack",
    image: "/hino-flow.png"
  },
  {
    title: "Open MRI",
    role: "Backend Developer",
    period: "Feb 2025 – Jun 2025",
    description:
      "Learning website for nurse training through interactive simulation. Admins manage simulation content, track user progress, and customize training modules.",
    stack: ["Express.js", "PostgreSQL", "Prisma ORM"],
    kind: "backend",
    image: "/open-mri.png",
  },
  {
    title: "BROMO – Broiler Monitoring",
    role: "Backend Developer",
    period: "Jul 2023 – Dec 2024",
    description:
      "System to monitor and manage broiler chicken farms. Collects environmental and operational data in real time and turns it into insights that help farmers work more efficiently.",
    stack: ["Kotlin", "Laravel", "MySQL"],
    kind: "backend",
    image: "/bromo.png",
  },
  {
    title: "Movie Ticket Booking App",
    role: "Android Developer · Mobile Development final project",
    period: "Oct 2023 – Dec 2023",
    description:
      "Android app made as a final project for Mobile app programming it has feature of browsing films, bookmarking them, and booking cinema tickets with a choice of cinema, schedule, seat class, and payment method. Admins manage the film catalog and posters.",
    stack: ["Kotlin", "Firebase", "Room"],
    kind: "mobile",
  },
  {
    title: "ASSETS Website",
    role: "Frontend Developer",
    period: "Jul 2023 – Oct 2023",
    description:
      "Information website for the Software Engineering Program at Gadjah Mada University, including an election feature for the organization's chairman.",
    stack: ["Laravel"],
    kind: "frontend",
  },
  {
    title: "Finion",
    role: "Game Developer",
    period: "Aug 2024 – Jan 2025",
    description:
      "Semi open-world 2D game that introduces financial literacy to children.",
    stack: ["Unity 2D", "C#"],
    kind: "game",
  },
  {
    title: "Anomali Hitam",
    role: "Game Developer",
    period: "Feb 2025 – Jun 2025",
    description:
      "Horror game made as a final project for the Game Development course, where players uncover the secrets behind a series of dark anomalies.",
    stack: ["Unreal Engine 5", "Blueprint"],
    kind: "game",
  },
];

const ARROW_STYLE =
  "flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-foreground transition-colors hover:border-primary";

const SPRING = { type: "spring", stiffness: 260, damping: 32 } as const;
const pad = (n: number) => String(n).padStart(2, "0");

export default function Projects() {
  const [current, setCurrent] = useState(0); // kartu yang ada di depan
  const dragged = useRef(false);
  const reduceMotion = useReducedMotion();
  const total = PROJECTS.length;

  // Berputar tanpa ujung: setelah kartu terakhir kembali ke kartu pertama
  const goTo = (i: number) => setCurrent((i + total) % total);

  // Posisi kartu relatif terhadap kartu depan, misalnya -2, -1, 0, 1, 2
  const offsetOf = (i: number) => {
    const half = Math.floor(total / 2);
    return ((i - current + total + half) % total) - half;
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    goTo(current + (e.key === "ArrowRight" ? 1 : -1));
  };

  return (
    <section id="projects" className="w-full overflow-hidden py-20 md:py-28">
      <div className="px-5 md:px-8">
        <h2 className="text-3xl font-bold text-foreground md:text-4xl">Projects</h2>
        <p className="mt-3 max-w-2xl text-secondary-text">
          A selection of backend, web, mobile, and game projects from my internship, coursework, and
          student organization work.
        </p>
      </div>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects"
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="mt-10 outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        {/* PANGGUNG 3D */}
        <motion.ul
          className="grid touch-pan-y cursor-grab justify-items-center py-6 [perspective:1400px] active:cursor-grabbing"
          onPointerDown={() => (dragged.current = false)}
          onPanStart={() => (dragged.current = true)}
          onPanEnd={(_, info) => {
            const swipe = info.offset.x + info.velocity.x * 0.2;
            if (Math.abs(swipe) > 60) goTo(current + (swipe < 0 ? 1 : -1));
          }}
        >
          {PROJECTS.map((p, i) => {
              const k = KIND_STYLE[p.kind];
              const offset = offsetOf(i);
              const distance = Math.abs(offset);
              const side = Math.sign(offset);
              const isActive = offset === 0;
              const isVisible = distance <= 2;

              return (
                <motion.li
                  key={p.title}
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${total}: ${p.title}`}
                  aria-hidden={!isActive}
                  initial={false}
                  animate={{
                    // persen dihitung dari lebar kartu itu sendiri
                    x: `${side * (distance === 1 ? 86 : distance === 2 ? 154 : distance * 90)}%`,
                    z: -distance * 180,
                    rotateY: -side * (distance === 1 ? 32 : 44),
                    opacity: isVisible ? 1 : 0,
                  }}
                  transition={reduceMotion ? { duration: 0 } : SPRING}
                  onClickCapture={(e) => {
                    if (dragged.current || !isActive) e.preventDefault();
                    if (!dragged.current && !isActive) goTo(i);
                  }}
                  style={{ zIndex: total - distance }}
                  className={`flex w-[80%] max-w-[420px] select-none [grid-area:1/1] ${isVisible ? "" : "pointer-events-none"}`}
                >
                  <article
                    className={`relative flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/40 transition-colors ${k.hover}`}
                  >
                    {/* Lapisan gelap untuk kartu samping, supaya kartu depan menonjol */}
                    <motion.div
                      aria-hidden="true"
                      initial={false}
                      animate={{ opacity: Math.min(distance * 0.45, 0.75) }}
                      transition={reduceMotion ? { duration: 0 } : SPRING}
                      className="pointer-events-none absolute inset-0 z-10 bg-background"
                    />

                    {/* VISUAL */}
                    <div className="relative flex aspect-video items-center justify-center overflow-hidden border-b border-line bg-background">
                      {p.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={p.image}
                          alt={`Preview of ${p.title}`}
                          draggable={false}
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      ) : (
                        <>
                          <span className={`absolute h-40 w-40 rounded-full opacity-25 blur-3xl ${k.dot}`} aria-hidden="true" />
                          <span className={`relative font-mono text-6xl font-bold ${k.text}`} aria-hidden="true">
                            {pad(i + 1)}
                          </span>
                        </>
                      )}
                    </div>

                    {/* DETAIL */}
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wide">
                        <span className={`h-2 w-2 rounded-full ${k.dot}`} aria-hidden="true" />
                        <span className={k.text}>{k.label}</span>
                        <span className="text-muted">· {p.period}</span>
                      </div>

                      <h3 className="mt-3 text-xl font-semibold text-foreground">{p.title}</h3>
                      <p className="mt-2 text-sm text-muted">{p.role}</p>
                      <p className="mt-4 flex-1 text-sm leading-relaxed text-secondary-text">{p.description}</p>

                      <ul className="mt-6 flex flex-wrap gap-2">
                        {p.stack.map((s) => (
                          <li key={s} className="rounded-md bg-elevated px-2.5 py-1 font-mono text-xs text-yellow">
                            {s}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-5">
                        {p.image && (
                          <a href={p.image} target="_blank" rel="noopener noreferrer" draggable={false} tabIndex={isActive ? 0 : -1} className="mt-5 text-sm font-medium text-cyan hover:underline">
                            Open image ↗
                          </a>
                        )}
                        {p.href && (
                          <a href={p.href} target="_blank" rel="noopener noreferrer" draggable={false} tabIndex={isActive ? 0 : -1} className="mt-5 text-sm font-medium text-cyan hover:underline">
                            View project →
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </motion.li>
              );
            })}
        </motion.ul>

        {/* KONTROL */}
        <div className="mt-6 flex items-center gap-4 px-5 md:gap-6 md:px-8">
          <span className="font-mono text-xs text-muted" aria-live="polite">
            <span className="text-foreground">{pad(current + 1)}</span> / {pad(total)}
          </span>

          <div className="flex flex-1 gap-1.5">
            {PROJECTS.map((p, i) => (
              <button
                key={p.title}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${p.title}`}
                aria-current={i === current}
                className="group flex-1 py-3"
              >
                <span className="relative block h-[3px] rounded-full bg-line transition-colors group-hover:bg-muted">
                  {i === current && (
                    <motion.span
                      layoutId="project-indicator"
                      transition={reduceMotion ? { duration: 0 } : SPRING}
                      className={`absolute inset-0 rounded-full ${KIND_STYLE[p.kind].dot}`}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button type="button" onClick={() => goTo(current - 1)} aria-label="Previous project" className={ARROW_STYLE}>
              ←
            </button>
            <button type="button" onClick={() => goTo(current + 1)} aria-label="Next project" className={ARROW_STYLE}>
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}