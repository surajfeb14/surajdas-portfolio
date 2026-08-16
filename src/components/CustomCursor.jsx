import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

// A two-part cursor: a precise dot that tracks 1:1, and a ring that trails
// behind on a spring. The ring swells over interactive elements, the dot
// hides inside it. Desktop + fine-pointer only, and fully disabled when the
// visitor prefers reduced motion.
export default function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(false);
  const [hot, setHot] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);

  const ringX = useSpring(x, { stiffness: 250, damping: 26, mass: 0.7 });
  const ringY = useSpring(y, { stiffness: 250, damping: 26, mass: 0.7 });

  useEffect(() => {
    if (reduceMotion) return;
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    setActive(true);
    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const onOver = (e) => {
      const t = e.target;
      setHot(t instanceof Element && Boolean(t.closest("a, button, [data-cursor-hot]")));
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      x.set(-200);
      y.set(-200);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reduceMotion, x, y]);

  if (!active) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ x: ringX, y: ringY }}
        className="pointer-events-none fixed left-0 top-0 z-[70]"
      >
        <motion.div
          className="-ml-[19px] -mt-[19px] h-[38px] w-[38px] rounded-full border"
          animate={{
            scale: pressed ? 0.82 : hot ? 1.75 : 1,
            borderColor: hot ? "rgba(124,92,255,0.9)" : "rgba(169,150,255,0.4)",
            backgroundColor: hot ? "rgba(124,92,255,0.12)" : "rgba(124,92,255,0)",
          }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{ x, y }}
        className="pointer-events-none fixed left-0 top-0 z-[71] mix-blend-difference"
      >
        <motion.div
          className="-ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full bg-white"
          animate={{ scale: hot ? 0 : pressed ? 1.6 : 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        />
      </motion.div>
    </>
  );
}
