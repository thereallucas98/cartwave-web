"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  /** "card" uses brand gradient; "light" uses white gradient (for dark section backgrounds) */
  variant?: "card" | "light";
  /** Show shimmer permanently instead of only on hover */
  alwaysActive?: boolean;
};

export function ShimmerCard({
  children,
  className,
  innerClassName,
  variant = "card",
  alwaysActive = false,
}: Props) {
  const gradientCn =
    variant === "light"
      ? "bg-gradient-to-br from-white via-white/0 to-white"
      : "bg-gradient-to-br from-primary via-primary/0 to-secondary";

  const opacityCn = alwaysActive
    ? "opacity-30 group-hover:opacity-70"
    : "opacity-0 group-hover:opacity-100";

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-border p-px transition-all duration-500 hover:scale-[1.02] hover:bg-border/30",
        className,
      )}
    >
      <div
        className={cn(
          "relative z-10 h-full rounded-[15px] bg-card transition-colors duration-500 group-hover:bg-accent/30",
          innerClassName,
        )}
      >
        {children}
      </div>

      <motion.div
        initial={{ rotate: "0deg" }}
        animate={{ rotate: "360deg" }}
        style={{ scale: 1.75 }}
        transition={{ repeat: Infinity, duration: 3.5, ease: "linear" }}
        className={cn(
          "absolute inset-0 z-0 transition-opacity duration-500",
          gradientCn,
          opacityCn,
        )}
      />
    </div>
  );
}
