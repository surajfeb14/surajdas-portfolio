import { useRef } from "react";
import { motion } from "framer-motion";

// Button that subtly pulls toward the cursor on hover — a small "wow" detail
// that stays out of the way until someone actually hovers it.
export default function MagneticButton({ children, className = "", as = "a", ...props }) {
  const ref = useRef(null);
  const Component = motion[as] ?? motion.a;

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.setProperty("--tx", `${x * 0.25}px`);
    el.style.setProperty("--ty", `${y * 0.25}px`);
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tx", "0px");
    el.style.setProperty("--ty", "0px");
  };

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: "translate(var(--tx, 0), var(--ty, 0))" }}
      className={`transition-transform duration-200 ease-out ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
