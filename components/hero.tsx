"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FileDown } from "lucide-react";
import SectionLabel from "./section-label";

gsap.registerPlugin(ScrollTrigger);

const WORDS = [
  "ASP.NET Core", "Laravel", "Next.js", "C#", "PHP", "Kotlin",
  "SQL Server", "MySQL", "PostgreSQL", "Firebase", "Prisma ORM",
  "EF Core", "Express.js", "Unity 2D", "Unreal Engine 5", "Backend",
];

// posisi [kiri %, atas %]
const SPOTS = [
  [18, 18], [68, 74], [75, 22], [24, 76], [48, 12], [14, 48],
  [84, 50], [52, 86], [32, 30], [66, 38], [34, 64], [70, 60],
  [50, 32], [20, 62], [80, 82], [50, 58],
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const q = gsap.utils.selector(root);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top 56px",
            end: "bottom bottom",
            scrub: 0.6,
          },
        });

        tl.to(q(".intro-name"), { scale: 2.5, autoAlpha: 0, duration: 1.5 }, 0);

        q(".intro-word").forEach((word, i) => {
          const at = 0.8 + i * 0.32;
          tl.fromTo(word, { z: -1000 }, { z: 700, duration: 2 }, at)
            .fromTo(word, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.7 }, at)
            .to(word, { autoAlpha: 0, duration: 0.6 }, at + 1.4);
        });

        tl.fromTo(q(".intro-about"), { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 1.5 }, 7.4)
          .to({}, { duration: 1.2 }); // jeda untuk membaca
      },
      root
    );

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="top" aria-label="Intro" className="relative z-20 bg-paper motion-safe:h-[450svh]">
      <div className="motion-safe:sticky motion-safe:top-14 motion-safe:h-[calc(100svh_-_56px)] motion-safe:overflow-hidden">
        {/* 1. Nama */}
        <div className="intro-name flex items-center justify-center px-5 py-20 text-center motion-safe:absolute motion-safe:inset-0">
          <h1 className="hero-name-text text-ink">
            Nur Muhammad
            <br />
            Kafabih
          </h1>
        </div>

        {/* 2. Kata-kata */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 [perspective:1000px] [transform-style:preserve-3d] motion-reduce:hidden">
          {WORDS.map((word, i) => (
            <span
              key={word}
              className="intro-word invisible absolute whitespace-nowrap font-mono text-lead text-ink md:text-title"
              style={{ left: `${SPOTS[i][0]}%`, top: `${SPOTS[i][1]}%`, translate: "-50% -50%" }}
            >
              {word}
            </span>
          ))}
        </div>

        {/* 3. Nama + About */}
        <div className="intro-about px-5 py-12 motion-safe:invisible motion-safe:absolute motion-safe:inset-0 motion-safe:overflow-hidden md:px-8 md:py-8">
          <div className="mx-auto flex h-full w-full max-w-[1080px] flex-col">
            <SectionLabel number="01" as="p">Profile</SectionLabel>

            <div className="flex flex-1 items-center py-6">
              <p className="hero-name-text text-ink">
                Nur Muhammad
                <br />
                Kafabih
              </p>
            </div>

            <div className="grid gap-6 border-t border-rule pt-6 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-7">
                <p className="text-lead text-ink-2">
                  Backend-focused software engineering student at Universitas Gadjah Mada.
                </p>
                <p className="mt-4 max-w-[62ch] text-body text-ink-2">
                  I built the backend of a returnable package inventory system during my
                  internship at PT Hino Motors Manufacturing Indonesia. I work mostly with
                  ASP.NET Core, Laravel, and Next.js, and I can also build Android apps
                  with Kotlin and Firebase.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="#work" className="inline-flex min-h-11 items-center rounded-[2px] bg-accent px-5 font-medium text-paper">
                    View projects
                  </a>
                  <a href="/CV_Nur_Muhammad_Kafabih.pdf" download className="inline-flex min-h-11 items-center rounded-[2px] border border-rule px-5 font-medium text-ink">
                    <FileDown
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="-ml-0.5 mr-2 h-4 w-4 text-ink-2"
                    />
                    Download CV
                  </a>
                </div>
              </div>

              <dl className="hidden space-y-5 border-l border-rule pl-8 md:col-span-5 md:block">
                {[
                  ["Focus", "Backend"],
                  ["Stack", "ASP.NET Core, Laravel, Next.js, Kotlin"],
                  ["Status", "Looking for opportunities"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="font-mono text-meta uppercase tracking-[0.08em] text-ink-2">{label}</dt>
                    <dd className="mt-1 text-body text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}