import { useEffect, useRef } from "react";

// A soft radial spotlight that follows the cursor — subtle, desktop-only.
// Uses direct DOM writes (no React state) so it never fights animation smoothness.
export default function CursorGlow() {
  const ref = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const el = ref.current;
    let raf = null;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        if (el) el.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(124,92,255,0.10), transparent 70%)`;
        raf = null;
      });
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed inset-0 z-30 hidden md:block"
      aria-hidden="true"
    />
  );
}
