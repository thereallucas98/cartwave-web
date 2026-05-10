"use client";
import { motion, useReducedMotion } from "framer-motion";
import { type IconType } from "react-icons";
import {
  SiNike, Si3M, SiAbstract, SiShopify, SiAirtable,
  SiStripe, SiBox, SiBytedance, SiChase, SiCloudbees,
  SiBmw, SiBurton, SiBuildkite, SiCouchbase, SiDailymotion,
  SiDeliveroo, SiEpicgames, SiGenius, SiGodaddy, SiHeroku,
} from "react-icons/si";

function TranslateWrapper({ children, reverse }: { children: React.ReactNode; reverse?: boolean }) {
  const shouldReduce = useReducedMotion();
  return (
    <motion.div
      initial={{ translateX: reverse ? "-100%" : "0%" }}
      animate={shouldReduce ? {} : { translateX: reverse ? "0%" : "-100%" }}
      transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
      className="flex gap-4 px-2"
    >
      {children}
    </motion.div>
  );
}

function LogoItem({ Icon }: { Icon: IconType }) {
  return (
    <span className="flex h-16 w-16 items-center justify-center rounded-lg text-muted-foreground/50 transition-colors duration-200 hover:bg-muted hover:text-foreground md:h-20 md:w-20">
      <Icon className="text-3xl md:text-4xl" />
    </span>
  );
}

function LogoRowTop() {
  return (
    <>
      <LogoItem Icon={SiNike} />
      <LogoItem Icon={Si3M} />
      <LogoItem Icon={SiAbstract} />
      <LogoItem Icon={SiShopify} />
      <LogoItem Icon={SiAirtable} />
      <LogoItem Icon={SiStripe} />
      <LogoItem Icon={SiBox} />
      <LogoItem Icon={SiBytedance} />
      <LogoItem Icon={SiChase} />
      <LogoItem Icon={SiCloudbees} />
    </>
  );
}

function LogoRowBottom() {
  return (
    <>
      <LogoItem Icon={SiBmw} />
      <LogoItem Icon={SiBurton} />
      <LogoItem Icon={SiBuildkite} />
      <LogoItem Icon={SiCouchbase} />
      <LogoItem Icon={SiDailymotion} />
      <LogoItem Icon={SiDeliveroo} />
      <LogoItem Icon={SiEpicgames} />
      <LogoItem Icon={SiGenius} />
      <LogoItem Icon={SiGodaddy} />
      <LogoItem Icon={SiHeroku} />
    </>
  );
}

export function ScrollingLogos() {
  return (
    <div className="mt-8">
      <div className="flex overflow-hidden">
        <TranslateWrapper><LogoRowTop /></TranslateWrapper>
        <TranslateWrapper><LogoRowTop /></TranslateWrapper>
        <TranslateWrapper><LogoRowTop /></TranslateWrapper>
      </div>
      <div className="mt-4 flex overflow-hidden">
        <TranslateWrapper reverse><LogoRowBottom /></TranslateWrapper>
        <TranslateWrapper reverse><LogoRowBottom /></TranslateWrapper>
        <TranslateWrapper reverse><LogoRowBottom /></TranslateWrapper>
      </div>
    </div>
  );
}
