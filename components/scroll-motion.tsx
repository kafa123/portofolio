"use client";

import { useEffect } from "react";

const ACTIVE_OFFSET = 120;

export default function ScrollMotion() {
  useEffect(() => {
    const labels = Array.from(
      document.querySelectorAll<HTMLElement>("[data-section-label]")
    );
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[id]")
    );
    const bar = document.querySelector<HTMLElement>("[data-read-progress]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let frame = 0;

    const update = () => {
      frame = 0;

      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (bar) {
        bar.style.transform = `scaleX(${progress})`;
      }

      const line = ACTIVE_OFFSET;
      let activeId = "";

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= line && rect.bottom > line) {
          activeId = section.id;
          break;
        }
      }

      if (!activeId) {
        for (const section of sections) {
          if (section.getBoundingClientRect().top <= line) {
            activeId = section.id;
          }
        }
      }

      if (!activeId) {
        activeId = sections[0]?.id ?? "";
      }

      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) {
        activeId = sections[sections.length - 1]?.id ?? activeId;
      }

      for (const label of labels) {
        const section = label.closest("section");
        label.dataset.active = section?.id === activeId ? "true" : "false";
      }
    };

    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    let observer: IntersectionObserver | undefined;

    if (!reduce && "IntersectionObserver" in window) {
      const animate = (el: HTMLElement) => {
        if (el.dataset.revealed === "true") {
          return;
        }

        el.dataset.revealed = "true";
        el.animate(
          [
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0 0 0)" },
          ],
          {
            duration: 800,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          }
        );
      };

      const reveal = (el: HTMLElement) => {
        if (el instanceof HTMLImageElement && !el.complete) {
          el.addEventListener("load", () => animate(el), { once: true });
          el.addEventListener(
            "error",
            () => {
              el.dataset.revealed = "true";
            },
            { once: true }
          );
          return;
        }

        animate(el);
      };

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) {
              continue;
            }

            reveal(entry.target as HTMLElement);
            observer?.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
      );

      document.querySelectorAll<HTMLElement>("[data-wipe]").forEach((el) => {
        observer?.observe(el);
      });
    }

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer?.disconnect();
    };
  }, []);

  return null;
}
