"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import heroStill from "@/public/images/hero-still.avif";
import { Bow } from "./Bow";

const MAX_OFFSET_PX = 8;

/**
 * Hero polaroid still with CSS-only entrance and desktop rAF mouse parallax (max 8px).
 */
export function HeroPolaroid() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const motionOk = window.matchMedia(
      "(prefers-reduced-motion: no-preference)"
    ).matches;

    if (!finePointer || !motionOk) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const applyTransform = () => {
      rafId = 0;
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translate3d(${targetX.toFixed(2)}px, ${targetY.toFixed(2)}px, 0)`;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetX = nx * MAX_OFFSET_PX;
      targetY = ny * MAX_OFFSET_PX;

      if (!rafId) {
        rafId = window.requestAnimationFrame(applyTransform);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      ref={parallaxRef}
      className="will-change-transform transition-transform duration-300 ease-out"
    >
      <figure className="hero-polaroid-enter relative bg-white p-3 pb-4 shadow-[0_16px_38px_-18px_rgba(209,18,47,0.22)]">
        {/* Bow pinned to top-left corner (~28% of polaroid width) */}
        <div className="hero-bow-pop pointer-events-none absolute -top-5 -left-5 z-20 w-[28%] -rotate-12">
          <Bow size={110} className="h-auto w-full" />
        </div>

        {/* 1px dashed inner stitch */}
        <div className="border border-dashed border-ink/25 p-2">
          <div className="relative overflow-hidden bg-lavender">
            <Image
              src={heroStill}
              alt="Editorial still life with cherry ribbon"
              priority
              placeholder="blur"
              sizes="(min-width:1024px) 28vw, 60vw"
              className="aspect-[4/4.6] w-full object-cover"
            />
          </div>
        </div>

        <figcaption className="mt-3 px-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/75">
          Fig. 01 — Still life with bow
        </figcaption>
      </figure>
    </div>
  );
}
