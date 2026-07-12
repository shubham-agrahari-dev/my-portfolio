"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time reduced-motion bypass, not a render loop
      setDone(true);
      onComplete();
      return;
    }

    const counter = { value: 0 };
    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => {
        setDone(true);
        onComplete();
      },
    });

    tl.set(logoRef.current, { opacity: 0, scale: 0.92, filter: "blur(6px)" });
    tl.to(logoRef.current, {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      duration: 1.1,
      ease: "power2.out",
    });
    tl.to(
      counter,
      {
        value: 100,
        duration: 1.6,
        ease: "power1.inOut",
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = String(
              Math.floor(counter.value)
            ).padStart(2, "0");
          }
        },
      },
      "<"
    );
    tl.to(
      barRef.current,
      { scaleX: 1, duration: 1.6, ease: "power1.inOut" },
      "<"
    );
    tl.to(logoRef.current, {
      opacity: 0,
      scale: 0.96,
      duration: 0.5,
      ease: "power2.in",
    });
    tl.to(
      rootRef.current,
      { yPercent: -100, duration: 0.9, ease: "power4.inOut" },
      "-=0.15"
    );

    return () => {
      tl.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
      aria-hidden
    >
      <div ref={logoRef} className="relative h-40 w-40 sm:h-52 sm:w-52">
        <Image
          src="/images/logo.png"
          alt=""
          fill
          priority
          sizes="208px"
          className="object-contain"
        />
      </div>

      <div className="mt-10 flex items-center gap-3 font-mono text-xs tracking-[0.3em] text-white/50">
        <span ref={counterRef}>00</span>
        <span>/</span>
        <span>100</span>
      </div>

      <div className="mt-6 h-px w-40 overflow-hidden bg-white/10 sm:w-56">
        <div
          ref={barRef}
          className="h-full w-full origin-left scale-x-0 bg-white"
        />
      </div>
    </div>
  );
}
