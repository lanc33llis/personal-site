"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

export function HomeHero({ children }: { children: ReactNode }) {
  const hero = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = hero.current;
    if (!section) return;

    // Set the mobile height before the gallery's return position is measured.
    const sizeToScreen = () => {
      section.style.setProperty("--phone-screen-height", `${window.screen.height}px`);
    };

    sizeToScreen();
    window.addEventListener("resize", sizeToScreen);
    return () => window.removeEventListener("resize", sizeToScreen);
  }, []);

  return (
    <section
      ref={hero}
      className="flex min-h-svh flex-col max-sm:pointer-coarse:min-h-[max(100lvh,calc(var(--phone-screen-height,100lvh)-1rem))] lg:h-dvh"
    >
      {children}
    </section>
  );
}
