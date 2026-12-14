"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const DynamicMotionEffects = dynamic(() => import("./MotionEffects"), {
  ssr: false,
});

/**
 * Defers GSAP bundle loading until after first paint.
 */
export function MotionRoot() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setReady(true);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  if (!ready) return null;
  return <DynamicMotionEffects />;
}
