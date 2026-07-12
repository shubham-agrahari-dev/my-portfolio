"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Magnetic from "@/components/Magnetic";
import { profile } from "@/lib/data";

// Deterministic pseudo-random contribution intensities so the grid renders
// the same on server and client (avoids hydration mismatches). Pure function
// of the cell index, no mutable closure state.
function hashToUnit(n: number) {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function useContributionGrid(weeks = 30, days = 7) {
  return useMemo(() => {
    return Array.from({ length: weeks }, (_, wi) =>
      Array.from({ length: days }, (_, di) => {
        const r = hashToUnit(wi * days + di + 1);
        if (r > 0.88) return 3;
        if (r > 0.7) return 2;
        if (r > 0.45) return 1;
        return 0;
      })
    );
  }, [weeks, days]);
}

const intensityClass = [
  "bg-white/[0.05]",
  "bg-white/25",
  "bg-white/55",
  "bg-white",
];

export default function GithubSection() {
  const grid = useContributionGrid();

  return (
    <section
      id="github"
      className="relative flex min-h-screen w-full flex-col items-center justify-center px-6 py-32 sm:px-10"
    >
      <div aria-hidden className="hairline absolute inset-x-0 top-0" />
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.6 }}
        className="font-mono text-xs uppercase tracking-[0.3em] text-white/40"
      >
        Open Source
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, delay: 0.05 }}
        className="font-display mt-4 max-w-xl text-center text-4xl font-semibold text-white sm:text-5xl"
      >
        Code, in the open.
      </motion.h2>

      <div className="mt-16 w-full max-w-3xl overflow-x-auto">
        <div className="flex min-w-[560px] gap-[3px]">
          {grid.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((level, di) => (
                <motion.div
                  key={di}
                  initial={{ opacity: 0, scale: 0.4 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.4,
                    delay: (wi * 7 + di) * 0.004,
                    ease: "easeOut",
                  }}
                  className={`h-[10px] w-[10px] rounded-[2px] ${intensityClass[level]}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-12"
      >
        <Magnetic>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            className="flex items-center gap-3 rounded-full border border-white/15 px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:border-white/40"
          >
            View GitHub
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </a>
        </Magnetic>
      </motion.div>
    </section>
  );
}
