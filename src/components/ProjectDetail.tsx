"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Lock, X } from "lucide-react";
import { lenisStore } from "@/components/SmoothScroll";
import type { Project } from "@/lib/data";

export default function ProjectDetail({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // pause Lenis so the overlay's own scroll container responds to the
    // mouse wheel instead of Lenis intercepting it for the page behind
    lenisStore.instance?.stop();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      lenisStore.instance?.start();
    };
  }, [project, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed inset-0 z-[80] bg-black/97 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
        >
          <button
            onClick={onClose}
            data-cursor-hover
            aria-label="Close case study"
            className="fixed right-6 top-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-white/40 hover:text-white sm:right-10 sm:top-8"
          >
            <X size={18} strokeWidth={1.5} />
          </button>

          <div
            data-lenis-prevent
            className="h-full w-full overflow-y-auto overscroll-contain"
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-28"
            >
              <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
                {/* image — sticky on large screens so it stays put while the points scroll */}
                <div className="lg:sticky lg:top-24">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded border border-white/10 bg-white/[0.03]">
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(min-width: 1024px) 560px, 100vw"
                      className="object-contain p-4"
                    />
                  </div>
                </div>

                {/* text content — scrolls naturally */}
                <div>
                  <span className="font-mono text-xs text-white/40">{project.index}</span>
                  <h2 className="font-display mt-3 text-4xl font-semibold text-white sm:text-5xl">
                    {project.title}
                  </h2>

                  {project.status && (
                    <span className="mt-4 inline-block rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                      {project.status}
                    </span>
                  )}

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/45"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-mist mt-6 text-base leading-relaxed sm:text-lg">
                    {project.description}
                  </p>

                  <div className="mt-10">
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/30">
                      What&apos;s Inside
                    </span>
                    <ul className="mt-5 flex flex-col gap-4">
                      {project.highlights.map((point) => (
                        <li key={point} className="flex gap-3 text-base leading-relaxed text-white/75 sm:text-lg">
                          <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/10 pt-8">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor-hover
                        className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white transition-opacity hover:opacity-70"
                      >
                        Live Demo <ArrowUpRight size={14} strokeWidth={1.5} />
                      </a>
                    )}
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor-hover
                        className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/60 transition-opacity hover:opacity-70"
                      >
                        GitHub <ArrowUpRight size={14} strokeWidth={1.5} />
                      </a>
                    ) : project.private ? (
                      <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/30">
                        <Lock size={12} strokeWidth={1.5} />
                        Private repository — client work
                      </span>
                    ) : (
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/25">
                        Source available on request
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
