"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

export function GsapAura() {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scope.current) return;
    const context = gsap.context(() => {
      gsap.to(".aura-ring", {
        rotate: 360,
        scale: 1.06,
        duration: 18,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 1.6,
      });
    }, scope);

    return () => context.revert();
  }, []);

  return (
    <div ref={scope} aria-hidden="true" className="absolute inset-0 -z-10 grid place-items-center overflow-hidden rounded-[2rem]">
      <div className="aura-ring absolute size-72 rounded-full border border-cyan-300/20 shadow-[0_0_80px_rgba(34,211,238,0.22)]" />
      <div className="aura-ring absolute size-96 rounded-full border border-purple-400/20 shadow-[0_0_90px_rgba(124,58,237,0.24)]" />
      <div className="aura-ring absolute size-[30rem] rounded-full border border-blue-400/15" />
    </div>
  );
}
