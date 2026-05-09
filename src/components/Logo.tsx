import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  variant?: "dark" | "light";
};

export function Logo({ className, variant = "dark" }: LogoProps) {
  return (
    <div className={cn("flex items-center", className)}>
      <Image
        src={variant === "light" ? "/image.webp" : "/image.png"}
        alt="Cartwave"
        width={140}
        height={36}
        className={cn(
          "h-8 w-auto object-contain",
          variant === "light" && "brightness-0 invert",
        )}
        priority
      />
    </div>
  );
}
