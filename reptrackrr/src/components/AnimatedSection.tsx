import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { ReactNode, CSSProperties } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  style?: CSSProperties;
}

export default function AnimatedSection({
  children,
  className = "",
  delay = 0,
  direction = "up",
  style,
}: AnimatedSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 40 : 0,
      x: direction === "left" ? -40 : direction === "right" ? 40 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: 0.6,
        delay,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={direction === "none" ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.6, delay } } } : variants}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
