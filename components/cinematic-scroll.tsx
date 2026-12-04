"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export default function CinematicScroll() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
        wide: "(min-width: 768px)",
        desktop: "(min-width: 1024px)",
        tall: "(min-height: 600px)",
      },
      (context) => {
        const { motion, wide, desktop, tall } = context.conditions!;
        const $ = (s: string) => document.querySelector<HTMLElement>(s);
        const contact = $("[data-contact]");

        if (!motion) {
          if (contact) contact.dataset.dark = "true";
          gsap.set("[data-contact-shade]", { opacity: 1 });
          return () => {
            if (contact) delete contact.dataset.dark;
          };
        }

        // Smooth scroll (desktop)
        let lenis: Lenis | null = null;
        const raf = (time: number) => lenis?.raf(time * 1000);
        if (desktop) {
          lenis = new Lenis({ duration: 1.05, anchors: { offset: -56 } });
          lenis.on("scroll", ScrollTrigger.update);
          gsap.ticker.add(raf);
          gsap.ticker.lagSmoothing(0);
        }

        // 1. Hero: zoom menembus nama
        const hero = $("[data-hero]");
        if (hero && wide) {
          const q = gsap.utils.selector(hero);
          gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: hero,
                start: "top 56px",
                end: "+=150%",
                pin: true,
                scrub: 0.6,
              },
            })
            .to(q("[data-hero-copy], [data-hero-label]"), { autoAlpha: 0, y: -40, duration: 0.2 }, 0)
            .fromTo(q(".hero-layer-mid"), { z: -140, opacity: 0 }, { z: 120, opacity: 0.5, duration: 0.5 }, 0)
            .fromTo(q(".hero-layer-back"), { z: -280, opacity: 0 }, { z: 60, opacity: 0.3, duration: 0.6 }, 0)
            .to(q("[data-hero-name]"), { scale: 9, duration: 1, ease: "power2.in" }, 0)
            .to(q(".hero-stage"), { autoAlpha: 0, duration: 0.25 }, 0.75);
        }

        // 2. Studi kasus: miring 3D, datar, lalu zoom
        const panel = $("[data-case-panel]");
        const image = $("[data-case-image]");
        if (panel && image && desktop && tall) {
          const tl = gsap.timeline({
            defaults: { ease: "power1.inOut", duration: 0.5 },
            scrollTrigger: {
              trigger: panel,
              start: "top 56px",
              end: "+=170%",
              pin: true,
              scrub: 0.8,
            },
          });

          tl.fromTo(
            image,
            { rotateY: -18, rotateX: 8, z: -180, scale: 0.92 },
            { rotateY: 0, rotateX: 0, z: 0, scale: 1, duration: 0.9 }
          )
            .to(image, { scale: 2, xPercent: -16, yPercent: -5 })
            .to(image, { xPercent: 14, yPercent: 7 })
            .to(image, { xPercent: -2, yPercent: -3 })
            .to(image, { scale: 1, xPercent: 0, yPercent: 0 });

          const progress = $("[data-case-progress]");
          if (progress) {
            tl.to(progress, { scaleX: 1, ease: "none", duration: tl.duration() }, 0);
          }
        }

        // 3. Proyek lain: datang dari kejauhan
        gsap.utils.toArray<HTMLElement>("[data-project-panel]").forEach((el) => {
          gsap.fromTo(
            el,
            wide ? { z: -420, y: 60, opacity: 0.15, rotateX: 5 } : { y: 28, opacity: 0.4 },
            {
              ...(wide ? { z: 0, rotateX: 0 } : {}),
              y: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 90%", end: "top 55%", scrub: 0.6 },
            }
          );
        });

        // 4. Parallax tipis
        if (wide) {
          gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
            gsap.fromTo(
              el,
              { y: 20 },
              {
                y: -20,
                ease: "none",
                scrollTrigger: { trigger: el.closest("section") ?? el, scrub: 0.6 },
              }
            );
          });
        }

        // 5. Contact: jadi gelap, judul tersingkap
        const title = $("[data-contact-title]");
        if (contact && title) {
          const setDark = (self: ScrollTrigger) => {
            contact.dataset.dark = String(self.progress > 0.35);
          };
          gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: contact,
                start: "top 75%",
                end: "top 35%",
                scrub: 0.6,
                onUpdate: setDark,
                onRefresh: setDark,
              },
            })
            .fromTo("[data-contact-shade]", { opacity: 0 }, { opacity: 1, duration: 0.4 })
            .fromTo(title, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.6 }, 0.3);
        }

        return () => {
          gsap.ticker.remove(raf);
          gsap.ticker.lagSmoothing(500, 33);
          lenis?.destroy();
          if (contact) delete contact.dataset.dark;
        };
      }
    );

    return () => mm.revert();
  }, []);

  return null;
}