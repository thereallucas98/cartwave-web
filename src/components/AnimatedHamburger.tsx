"use client";
import { type Variants, MotionConfig, motion } from "framer-motion";

const topVariants: Variants = {
  open: {
    rotate: ["0deg", "0deg", "45deg"],
    top: ["35%", "50%", "50%"],
  },
  closed: {
    rotate: ["45deg", "0deg", "0deg"],
    top: ["50%", "50%", "35%"],
  },
};

const middleVariants: Variants = {
  open: { rotate: ["0deg", "0deg", "-45deg"] },
  closed: { rotate: ["-45deg", "0deg", "0deg"] },
};

const bottomVariants: Variants = {
  open: {
    rotate: ["0deg", "0deg", "45deg"],
    bottom: ["35%", "50%", "50%"],
    left: "50%",
  },
  closed: {
    rotate: ["45deg", "0deg", "0deg"],
    bottom: ["50%", "50%", "35%"],
    left: "calc(50% + 5px)",
  },
};

type Props = {
  active: boolean;
  onClick: () => void;
  "aria-controls"?: string;
};

export function AnimatedHamburger({ active, onClick, "aria-controls": ariaControls }: Props) {
  return (
    <MotionConfig transition={{ duration: 0.5, ease: "easeInOut" }}>
      <motion.button
        initial={false}
        animate={active ? "open" : "closed"}
        onClick={onClick}
        aria-label={active ? "Fechar menu" : "Abrir menu"}
        aria-expanded={active}
        aria-controls={ariaControls}
        className="relative h-10 w-10 cursor-pointer rounded-md transition-colors duration-200 hover:bg-muted"
      >
        <motion.span
          variants={topVariants}
          className="absolute h-[2px] w-5 rounded-full bg-foreground"
          style={{ y: "-50%", left: "50%", x: "-50%", top: "35%" }}
        />
        <motion.span
          variants={middleVariants}
          className="absolute h-[2px] w-5 rounded-full bg-foreground"
          style={{ left: "50%", x: "-50%", top: "50%", y: "-50%" }}
        />
        <motion.span
          variants={bottomVariants}
          className="absolute h-[2px] w-2.5 rounded-full bg-foreground"
          style={{ x: "-50%", y: "50%", bottom: "35%", left: "calc(50% + 5px)" }}
        />
      </motion.button>
    </MotionConfig>
  );
}
