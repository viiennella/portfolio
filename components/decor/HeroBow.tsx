"use client";

import { useEffect, useRef } from "react";
import { Bow } from "./Bow";

export interface HeroBowProps {
  className?: string;
  size?: number;
}

const MAX_OFFSET_PX = 12;

/**
 * Client-only mouse parallax wrapper around the hero cherry satin bow.
 * Throttled via requestAnimationFrame; disabled on touch and reduced-motion.
 */
export function HeroBow({ className = "", size = 200 }: HeroBowProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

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
      if (wrapperRef.current) {
        wrapperRef.current.style.transform = `translate3d(${targetX.toFixed(2)}px, ${targetY.toFixed(2)}px, 0)`;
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
      ref={wrapperRef}
      className={`will-change-transform transition-transform duration-300 ease-out ${className}`}
    >
      <Bow size={size} className="h-auto w-[128px] sm:w-[172px] lg:w-[220px]" />
    </div>
  );
}
