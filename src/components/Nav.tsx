"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Magnetic from "@/components/Magnetic";

const sections = [
  { id: "hero", label: "Intro" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Nav({ visible }: { visible: boolean }) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-5 sm:px-10"
    >
      <Link
        href="/"
        aria-label="Shubham — home"
        data-cursor-hover
        className="group flex items-center gap-3"
      >
        <div className="relative h-11 w-11 overflow-hidden sm:h-12 sm:w-12">
          <Image
            src="/images/logo-mark.png"
            alt="Shubham logo"
            fill
            sizes="48px"
            className="object-contain"
            priority
          />
          {/* metallic sheen sweep on hover, matches the logo's silver finish */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:translate-x-full group-hover:opacity-100"
          />
        </div>
        <span className="font-display hidden text-base font-semibold tracking-tight text-white/90 sm:block">
          Shubham
        </span>
      </Link>

      <nav
        aria-label="Section navigation"
        className="hidden items-center gap-9 font-mono text-[13px] uppercase tracking-[0.2em] text-white/55 lg:flex"
      >
        {sections.map((s) => (
          <button
            key={s.id}
            data-cursor-hover
            onClick={() => scrollTo(s.id)}
            className="transition-colors duration-300 hover:text-white"
          >
            {s.label}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <button
          data-cursor-hover
          onClick={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true }))}
          aria-label="Open command palette"
          className="hidden items-center gap-2 rounded-full border border-white/10 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.15em] text-white/40 transition-colors duration-300 hover:border-white/30 hover:text-white/70 sm:flex"
        >
          <kbd className="font-mono">⌘K</kbd>
        </button>

        <Magnetic>
          <button
            data-cursor-hover
            onClick={() => scrollTo("contact")}
            className="rounded-full border border-white/15 px-4 py-2 font-mono text-[13px] uppercase tracking-[0.2em] text-white/80 transition-colors duration-300 hover:border-white/40 hover:text-white sm:px-5"
          >
            Let&apos;s Talk
          </button>
        </Magnetic>
      </div>
    </motion.header>
  );
}

