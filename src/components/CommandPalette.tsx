"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mail, Search } from "lucide-react";
import { lenisStore } from "@/components/SmoothScroll";
import { profile } from "@/lib/data";

type Command = {
  label: string;
  hint: string;
  action: () => void;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
};

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlight, setHighlight] = useState(0);

  const commands = useMemo<Command[]>(
    () => [
      {
        label: "Go to Intro",
        hint: "Section",
        icon: ArrowUpRight,
        action: () => document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        label: "Go to Work",
        hint: "Section",
        icon: ArrowUpRight,
        action: () => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        label: "Go to Skills",
        hint: "Section",
        icon: ArrowUpRight,
        action: () => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        label: "Go to Contact",
        hint: "Section",
        icon: ArrowUpRight,
        action: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        label: "Email Shubham",
        hint: profile.email,
        icon: Mail,
        action: () => window.open(`mailto:${profile.email}`, "_self"),
      },
      {
        label: "Open GitHub",
        hint: "New tab",
        icon: ArrowUpRight,
        action: () => window.open(profile.github, "_blank"),
      },
      {
        label: "Open LinkedIn",
        hint: "New tab",
        icon: ArrowUpRight,
        action: () => window.open(profile.linkedin, "_blank"),
      },
    ],
    []
  );

  const filtered = useMemo(
    () =>
      commands.filter((c) =>
        c.label.toLowerCase().includes(query.toLowerCase())
      ),
    [commands, query]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const isK = e.key.toLowerCase() === "k";
      if ((e.metaKey || e.ctrlKey) && isK) {
        e.preventDefault();
        setOpen((v) => !v);
        return;
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reset search state each time the palette opens
      setQuery("");
      setHighlight(0);
      document.body.style.overflow = "hidden";
      lenisStore.instance?.stop();
    } else {
      document.body.style.overflow = "";
      lenisStore.instance?.start();
    }
    return () => {
      document.body.style.overflow = "";
      lenisStore.instance?.start();
    };
  }, [open]);

  const runHighlighted = () => {
    const cmd = filtered[highlight];
    if (cmd) {
      cmd.action();
      setOpen(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/80 px-4 pt-[14vh] backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-black/95 shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <Search size={16} strokeWidth={1.5} className="text-white/40" />
              <input
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setHighlight(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setHighlight((h) => Math.min(h + 1, filtered.length - 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setHighlight((h) => Math.max(h - 1, 0));
                  } else if (e.key === "Enter") {
                    runHighlighted();
                  }
                }}
                placeholder="Type a command…"
                className="w-full bg-transparent font-mono text-sm text-white placeholder:text-white/30 focus:outline-none"
              />
              <kbd className="rounded border border-white/15 px-1.5 py-0.5 font-mono text-[10px] text-white/40">
                ESC
              </kbd>
            </div>

            <ul data-lenis-prevent className="max-h-72 overflow-y-auto py-2">
              {filtered.length === 0 && (
                <li className="px-5 py-6 text-center font-mono text-xs text-white/30">
                  No matches
                </li>
              )}
              {filtered.map((cmd, i) => {
                const Icon = cmd.icon;
                return (
                  <li key={cmd.label}>
                    <button
                      onMouseEnter={() => setHighlight(i)}
                      onClick={() => {
                        cmd.action();
                        setOpen(false);
                      }}
                      className={`flex w-full items-center justify-between px-5 py-3 text-left transition-colors ${
                        highlight === i ? "bg-white/[0.06]" : ""
                      }`}
                    >
                      <span className="flex items-center gap-3 font-display text-sm text-white">
                        <Icon size={14} strokeWidth={1.5} className="text-white/40" />
                        {cmd.label}
                      </span>
                      <span className="font-mono text-[11px] text-white/30">{cmd.hint}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
