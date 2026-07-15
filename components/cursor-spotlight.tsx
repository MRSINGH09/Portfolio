"use client";

import { useEffect, useState } from "react";

export function CursorSpotlight() {
  const [position, setPosition] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => setPosition({ x: event.clientX, y: event.clientY });
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden opacity-70 mix-blend-screen lg:block"
      style={{
        background: `radial-gradient(420px circle at ${position.x}px ${position.y}px, rgba(34, 211, 238, 0.16), rgba(124, 58, 237, 0.08) 35%, transparent 70%)`,
      }}
    />
  );
}
