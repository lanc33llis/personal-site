"use client";

import { useEffect, useRef, useState } from "react";
import { WaterBackground } from "@/components/water-background";
import { assetUrl } from "@/lib/cdn-assets.mjs";
import headingStyles from "../hero-heading.module.css";

export function HeroWater({ revealDelay }: { revealDelay: number }) {
  const panel = useRef<HTMLDivElement>(null);
  const [motionEnabled, setMotionEnabled] = useState(false);
  const [inView, setInView] = useState(false);
  const [texture, setTexture] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!motionEnabled || texture) return;

    const image = new Image();
    image.crossOrigin = "anonymous";
    image.src = assetUrl("/fluted-glass.webp");
    let active = true;

    void image.decode().then(() => {
      if (active) setTexture(image);
    }).catch(() => {
      // Keep the panel white if the texture cannot be decoded.
    });

    return () => { active = false; };
  }, [motionEnabled, texture]);

  useEffect(() => {
    const element = panel.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => setMotionEnabled(!motion.matches);

    syncPlayback();
    motion.addEventListener("change", syncPlayback);
    return () => motion.removeEventListener("change", syncPlayback);
  }, []);

  return (
    <div
      ref={panel}
      className={`${headingStyles.background} absolute inset-0 bg-white`}
      style={{ animationDelay: `${revealDelay}s` }}
    >
      {motionEnabled && inView && texture && (
        <WaterBackground revealImmediately texture={texture} />
      )}
    </div>
  );
}
