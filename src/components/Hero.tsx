"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import Magnetic from "@/components/Magnetic";
import { profile } from "@/lib/data";

gsap.registerPlugin(SplitText);

export default function Hero({ start }: { start: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const greetRef = useRef<HTMLParagraphElement>(null);
  const line1Ref = useRef<HTMLHeadingElement>(null);
  const line2Ref = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!start) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set([greetRef.current, line1Ref.current, line2Ref.current, ctaRef.current], {
          opacity: 1,
        });
        return;
      }

      const split1 = new SplitText(line1Ref.current, { type: "lines", linesClass: "line-mask" });
      const split2 = new SplitText(line2Ref.current, { type: "lines", linesClass: "line-mask" });

      gsap.set([split1.lines, split2.lines], { yPercent: 110 });
      gsap.set(greetRef.current, { opacity: 0, y: 12 });
      gsap.set(ctaRef.current, { opacity: 0, y: 12 });

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.to(greetRef.current, { opacity: 1, y: 0, duration: 0.7 })
        .to(split1.lines, { yPercent: 0, duration: 1, stagger: 0.08 }, "-=0.3")
        .to(split2.lines, { yPercent: 0, duration: 1, stagger: 0.08 }, "-=0.7")
        .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4");
    }, sectionRef);

    return () => ctx.revert();
  }, [start]);

  const scrollToIntro = () => {
    document.getElementById("intro")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex h-screen w-full flex-col items-start justify-center overflow-hidden px-6 sm:px-10"
    >
      <p
        ref={greetRef}
        className="font-mono text-xs uppercase tracking-[0.35em] text-white/50"
      >
        Hello.
      </p>

      <h1 className="mt-6 max-w-5xl">
        <div className="overflow-hidden">
          <span
            ref={line1Ref}
            className="font-display block text-[13vw] font-semibold leading-[0.95] text-white sm:text-[9vw] lg:text-[7.2vw]"
          >
            I&apos;m Shubham.
          </span>
        </div>
        <div className="mt-2 overflow-hidden">
          <span
            ref={line2Ref}
            className="font-display block text-[7vw] font-medium leading-[1.05] text-white/70 sm:text-[4vw] lg:text-[3vw]"
          >
            {profile.tagline}
          </span>
        </div>
      </h1>

      <div ref={ctaRef} className="mt-14">
        <Magnetic>
          <button
            data-cursor-hover
            onClick={scrollToIntro}
            className="group flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-white/70 transition-colors duration-300 hover:text-white"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/25 transition-colors duration-300 group-hover:border-white/70">
              <span className="block h-2 w-2 translate-y-[-2px] rotate-45 border-b border-r border-white/70" />
            </span>
            Explore
          </button>
        </Magnetic>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/2 h-[70vh] w-[70vh] -translate-y-1/2 opacity-[0.045] sm:h-[85vh] sm:w-[85vh]"
      >
        <Image src="/images/logo.png" alt="" fill className="object-contain" />
      </div>

      <div
        aria-hidden
        className="hairline pointer-events-none absolute inset-x-0 bottom-0"
      />
    </section>
  );
}
