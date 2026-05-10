"use client";

import { type Variants, motion, useReducedMotion } from "framer-motion";

const variants: Variants = {
  initial: {
    scaleY: 0.5,
    opacity: 0,
  },
  animate: {
    scaleY: 1,
    opacity: 1,
    transition: {
      repeat: Infinity,
      repeatType: "mirror",
      duration: 1,
      ease: "circIn",
    },
  },
};

function BarLoader() {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      transition={{ staggerChildren: shouldReduce ? 0 : 0.25 }}
      initial="initial"
      animate="animate"
      className="flex gap-1"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          variants={shouldReduce ? {} : variants}
          className="h-12 w-2 rounded-full bg-primary"
        />
      ))}
    </motion.div>
  );
}

export default function Loading() {
  return (
    <div className="grid min-h-[60vh] place-content-center">
      <BarLoader />
    </div>
  );
}
