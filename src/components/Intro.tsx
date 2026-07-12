"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { introLines } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function Intro() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lines = lineRefs.current.filter(Boolean) as HTMLParagraphElement[];

    if (reduced) {
      gsap.set(lines, { opacity: 1, position: "relative" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(lines, { opacity: 0, y: 30 });
      gsap.set(lines[0], { opacity: 1, y: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: `+=${lines.length * 100}%`,
          scrub: 0.6,
          pin: stageRef.current,
        },
      });

      lines.forEach((line, i) => {
        if (i === 0) return;
        tl.to(lines[i - 1], { opacity: 0, y: -30, duration: 0.4 }, i - 0.4)
          .to(line, { opacity: 1, y: 0, duration: 0.4 }, i - 0.4);
      });
      // hold the last line briefly before release
      tl.to({}, { duration: 0.6 });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="intro"
      ref={wrapperRef}
      style={{ height: `${(introLines.length + 0.6) * 100}vh` }}
      className="relative"
    >
      <div
        ref={stageRef}
        className="flex h-screen w-full items-center justify-center px-6 sm:px-10"
      >
        <div className="relative w-full max-w-4xl text-center">
          {introLines.map((line, i) => (
            <p
              key={line}
              ref={(el) => {
                lineRefs.current[i] = el;
              }}
              className="font-display absolute inset-x-0 text-4xl font-medium leading-tight text-white sm:text-6xl lg:text-7xl"
            >
              {line}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
