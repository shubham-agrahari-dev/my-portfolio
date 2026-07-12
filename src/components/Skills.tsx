"use client";

import { motion } from "framer-motion";
import { Code2, Server, Database, Wrench } from "lucide-react";
import { skills } from "@/lib/data";

const categoryIcon: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>> = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  Tools: Wrench,
};

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const card = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Skills() {
  return (
    <section
      id="skills"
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
        Capabilities
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, delay: 0.05 }}
        className="font-display mt-4 max-w-2xl text-center text-4xl font-semibold text-white sm:text-5xl"
      >
        What I work with.
      </motion.h2>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="mt-16 grid w-full max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2"
      >
        {skills.map((category) => {
          const Icon = categoryIcon[category.label] ?? Code2;
          return (
            <motion.div
              key={category.label}
              variants={card}
              whileHover={{ y: -6, borderColor: "rgba(255,255,255,0.35)" }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-white/40">
                  {category.label}
                </h3>
                <Icon size={18} strokeWidth={1.4} className="text-white/30" />
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="font-display text-xl font-medium text-white/90 sm:text-2xl"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-white/30"
      >
        Currently exploring — Node.js
      </motion.p>
    </section>
  );
}
