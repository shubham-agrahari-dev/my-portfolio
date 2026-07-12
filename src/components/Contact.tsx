"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import Magnetic from "@/components/Magnetic";
import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative flex min-h-screen w-full flex-col items-center justify-center px-6 py-32 text-center sm:px-10"
    >
      <div aria-hidden className="hairline absolute inset-x-0 top-0" />
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.6 }}
        className="font-mono text-xs uppercase tracking-[0.3em] text-white/40"
      >
        Get In Touch
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="font-display mt-6 max-w-4xl text-[11vw] font-semibold leading-[0.98] text-white sm:text-[6vw] lg:text-[5vw]"
      >
        Let&apos;s Build Something Together.
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="mt-12"
      >
        <Magnetic>
          <a
            href={`mailto:${profile.email}`}
            data-cursor-hover
            className="group flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 font-mono text-sm text-white transition-colors duration-300 hover:border-white/50"
          >
            <Mail size={16} strokeWidth={1.5} />
            {profile.email}
            <ArrowUpRight
              size={16}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </Magnetic>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mt-10 flex items-center gap-8"
      >
        <Magnetic>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            aria-label="GitHub"
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-white"
          >
            GitHub <ArrowUpRight size={13} strokeWidth={1.5} />
          </a>
        </Magnetic>
        <Magnetic>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            aria-label="LinkedIn"
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-white"
          >
            LinkedIn <ArrowUpRight size={13} strokeWidth={1.5} />
          </a>
        </Magnetic>
      </motion.div>

      <div className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-1 px-6 font-mono text-[10px] uppercase tracking-[0.2em] text-white/25 sm:flex-row sm:justify-between sm:px-10">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with intention.</span>
      </div>
    </section>
  );
}
