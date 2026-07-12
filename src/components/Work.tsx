"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import ProjectDetail from "@/components/ProjectDetail";
import { projects, type Project } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

function ProjectPanel({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (p: Project) => void;
}) {
  return (
    <div className="relative flex h-screen w-screen shrink-0 items-center justify-center overflow-hidden px-6 sm:px-10">
      {/* real screenshot, ghosted large in the background — same visual language as the hero watermark.
          The vignette keeps the center (where the text sits) fully black; only the far edges hint at the image. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.05]"
      >
        <div className="relative h-[60vh] w-[80vw] max-w-3xl">
          <Image
            src={project.image}
            alt=""
            fill
            sizes="100vw"
            className="object-contain grayscale"
          />
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, black 0%, black 48%, transparent 88%)",
        }}
      />

      <button
        onClick={() => onOpen(project)}
        data-cursor-hover
        className="group relative z-10 flex flex-col items-center text-center"
        aria-label={`Open case study — ${project.title}`}
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/15 font-mono text-lg text-white/60 transition-colors duration-300 group-hover:border-white/40 group-hover:text-white">
          {project.index}
        </span>

        <h3 className="font-display mt-7 text-4xl font-semibold text-white sm:text-5xl">
          {project.title}
        </h3>

        <ul className="mt-5 flex flex-col items-center gap-2">
          {project.teaserPoints.map((point) => (
            <li key={point} className="text-mist text-base leading-relaxed sm:text-lg">
              {point}
            </li>
          ))}
        </ul>

        <span className="mt-8 flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70 transition-colors duration-300 group-hover:border-white/40 group-hover:text-white">
          View Case Study
          <ArrowRight size={13} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </button>
    </div>
  );
}

export default function Work() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Project | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;
      const distance = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: () => `+=${distance}`,
          scrub: 0.6,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" aria-label="Featured work" className="relative">
      <div ref={containerRef} className="relative h-screen w-full overflow-hidden">
        <div className="pointer-events-none absolute left-0 top-16 z-10 px-6 sm:px-10">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-white/40">
            Featured Work
          </span>
          <h2 className="font-display mt-4 max-w-lg text-3xl font-semibold text-white sm:text-4xl">
            Two systems. Real institutes. Real money moving.
          </h2>
        </div>

        <div ref={trackRef} className="flex h-full w-max">
          {projects.map((project) => (
            <ProjectPanel key={project.index} project={project} onOpen={setActive} />
          ))}
          <div className="flex h-screen w-[40vw] shrink-0 items-center justify-center sm:w-[20vw]" aria-hidden />
        </div>
      </div>

      <ProjectDetail project={active} onClose={() => setActive(null)} />
    </section>
  );
}
