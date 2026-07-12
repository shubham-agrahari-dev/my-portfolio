"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${self.progress})`;
        }
      },
    });
    return () => trigger.kill();
  }, []);

  return (
    <div className="fixed left-0 top-0 z-50 h-[2px] w-full bg-white/5">
      <div
        ref={barRef}
        className="h-full w-full origin-left scale-x-0 bg-white"
      />
    </div>
  );
}
