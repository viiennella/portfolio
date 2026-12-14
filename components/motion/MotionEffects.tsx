"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Dynamically imported after first paint.
 * Drives ScrollTrigger.batch reveals, desktop magnetic CTA,
 * and optional desktop cherry cursor.
 */
export default function MotionEffects() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const sparkleRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    // 1. Section reveals (respects prefers-reduced-motion)
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const revealEls = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      const belowFold = revealEls.filter((el) => {
        const rect = el.getBoundingClientRect();
        return rect.top > window.innerHeight * 0.92;
      });

      if (belowFold.length > 0) {
        gsap.set(belowFold, { opacity: 0, y: 18 });

        ScrollTrigger.batch(belowFold, {
          start: "top 88%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.08,
              ease: "power3.out",
              overwrite: true,
            });
          },
        });
      }
    });

    // 2. Desktop-only magnetic CTA & custom cherry cursor
    mm.add(
      "(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const magneticEls = gsap.utils.toArray<HTMLElement>("[data-magnetic]");
        const cleanups: Array<() => void> = [];

        for (const el of magneticEls) {
          const xTo = gsap.quickTo(el, "x", {
            duration: 0.35,
            ease: "power3.out",
          });
          const yTo = gsap.quickTo(el, "y", {
            duration: 0.35,
            ease: "power3.out",
          });

          const onMove = (e: PointerEvent) => {
            const rect = el.getBoundingClientRect();
            const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
            const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
            xTo(gsap.utils.clamp(-8, 8, dx * 8));
            yTo(gsap.utils.clamp(-8, 8, dy * 8));
          };

          const onLeave = () => {
            xTo(0);
            yTo(0);
          };

          el.addEventListener("pointermove", onMove);
          el.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            el.removeEventListener("pointermove", onMove);
            el.removeEventListener("pointerleave", onLeave);
          });
        }

        const dot = cursorRef.current;
        const sparkle = sparkleRef.current;

        if (dot && sparkle) {
          gsap.set(dot, { xPercent: -50, yPercent: -50, opacity: 0 });
          gsap.set(sparkle, { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.4 });

          const dotX = gsap.quickTo(dot, "x", { duration: 0.16, ease: "power3.out" });
          const dotY = gsap.quickTo(dot, "y", { duration: 0.16, ease: "power3.out" });

          const onPointerMove = (e: PointerEvent) => {
            gsap.to(dot, { opacity: 0.85, duration: 0.2, overwrite: "auto" });
            dotX(e.clientX);
            dotY(e.clientY);

            const target = e.target as HTMLElement | null;
            const interactive = target?.closest("a, button, [role='button']");
            gsap.to(dot, {
              scale: interactive ? 2.4 : 1,
              opacity: interactive ? 0.35 : 0.85,
              duration: 0.2,
              overwrite: "auto",
            });
          };

          const onPointerDown = (e: PointerEvent) => {
            gsap.set(sparkle, {
              x: e.clientX,
              y: e.clientY,
              scale: 0.4,
              opacity: 1,
            });
            gsap.to(sparkle, {
              scale: 1.5,
              opacity: 0,
              duration: 0.42,
              ease: "power2.out",
              overwrite: true,
            });
          };

          const onMouseLeave = () => {
            gsap.to(dot, { opacity: 0, duration: 0.2 });
          };

          window.addEventListener("pointermove", onPointerMove, { passive: true });
          window.addEventListener("pointerdown", onPointerDown, { passive: true });
          document.addEventListener("mouseleave", onMouseLeave);

          cleanups.push(() => {
            window.removeEventListener("pointermove", onPointerMove);
            window.removeEventListener("pointerdown", onPointerDown);
            document.removeEventListener("mouseleave", onMouseLeave);
          });
        }

        return () => {
          for (const fn of cleanups) fn();
        };
      }
    );

    return () => {
      mm.revert();
    };
  });

  return (
    <>
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden h-2.5 w-2.5 rounded-full bg-cherry opacity-0 md:block"
      />
      <div
        ref={sparkleRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden text-cherry opacity-0 md:block"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 1.5C12.7 8.1 15.9 11.3 22.5 12C15.9 12.7 12.7 15.9 12 22.5C11.3 15.9 8.1 12.7 1.5 12C8.1 11.3 11.3 8.1 12 1.5Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </>
  );
}
