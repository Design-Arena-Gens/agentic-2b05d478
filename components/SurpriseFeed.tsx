"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { LuRefreshCw, LuSparkles } from "react-icons/lu";
import type { Surprise } from "../lib/surprises";
import { bootstrapTimeline, createSurprise } from "../lib/surprises";
import { SurpriseVisual } from "./SurpriseVisual";

export function SurpriseFeed() {
  const [state, setState] = useState(() => {
    const initial = bootstrapTimeline();
    return {
      surprises: initial,
      active: initial[0]
    };
  });
  const { surprises, active } = state;
  const [isLoading, setIsLoading] = useState(false);

  const triggerSurprise = () => {
    setIsLoading(true);
    setTimeout(() => {
      setState((prev) => {
        const next = createSurprise(prev.surprises[0]?.id);
        const updated = [next, ...prev.surprises].slice(0, 12);
        return {
          surprises: updated,
          active: next
        };
      });
      setIsLoading(false);
    }, 420);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <div className="flex flex-col gap-4 rounded-3xl border border-white/5 bg-slate-950/40 p-6 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Instantané</p>
            <h2 className="mt-2 text-3xl font-display text-white">Surprise actuelle</h2>
          </div>
          <button
            onClick={triggerSurprise}
            className="group inline-flex items-center gap-2 rounded-full border border-slate-700/50 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-purple-400/60 hover:bg-purple-400/10"
          >
            <LuSparkles className="h-4 w-4 text-purple-300 transition group-hover:rotate-12" />
            Composer
          </button>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col gap-4"
          >
            <div className="gradient-ring relative overflow-hidden rounded-3xl border border-purple-400/20 bg-slate-900/60 p-6">
              <div className="absolute inset-x-6 top-6 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-purple-200/70">
                <span className="inline-flex h-2 w-2 rounded-full bg-purple-500" />
                {active.title}
              </div>
              <motion.div
                className="pt-10 text-lg text-slate-200"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <p className="max-w-xl leading-relaxed text-slate-100/90">{active.description}</p>
                <DynamicContent surprise={active} />
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="flex items-center justify-end gap-2 text-xs text-slate-400">
          <LuRefreshCw
            className={`h-4 w-4 ${isLoading ? "animate-spin text-purple-300" : "text-slate-500"}`}
          />
          {isLoading ? "Téléportation en cours" : "Une nouvelle surprise est prête"}
        </div>
      </div>

      <div className="flex h-full flex-col gap-3 rounded-3xl border border-white/5 bg-slate-950/30 p-6 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Archive</p>
          <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
            {surprises.length} surprises
          </span>
        </div>
        <div className="scrollbar-hidden flex flex-1 flex-col gap-3 overflow-y-auto pr-1">
          {surprises.map((surprise) => (
            <button
              key={surprise.id}
              className={`rounded-2xl border px-4 py-3 text-left transition ${
                active.id === surprise.id
                  ? "border-purple-400/50 bg-purple-400/10"
                  : "border-white/5 bg-white/5 hover:border-purple-400/30 hover:bg-purple-500/5"
              }`}
              onClick={() =>
                setState((prev) => ({
                  surprises: prev.surprises,
                  active: surprise
                }))
              }
            >
              <div className="text-sm font-semibold text-slate-100">{surprise.title}</div>
              <p className="mt-1 line-clamp-2 text-xs text-slate-300/90">{surprise.description}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function DynamicContent({ surprise }: { surprise: Surprise }) {
  if (surprise.kind === "haiku" && surprise.payload) {
    const { text } = surprise.payload as { text: string };
    return (
      <div className="mt-6 whitespace-pre-line rounded-2xl border border-purple-100/10 bg-white/5 p-5 font-display text-lg leading-relaxed tracking-wide text-purple-100/90">
        {text}
      </div>
    );
  }

  if (surprise.kind === "futureDiary" && surprise.payload) {
    const { prompt } = surprise.payload as { prompt: string };
    return (
      <div className="mt-6 rounded-2xl border border-emerald-200/10 bg-emerald-400/10 p-5 text-base text-emerald-100/90">
        {prompt}
      </div>
    );
  }

  if (surprise.kind === "microQuest") {
    return (
      <div className="mt-6 rounded-2xl border border-sky-200/10 bg-sky-400/10 p-4 text-sm text-sky-100/90">
        Expérience : prends 45 secondes pour suivre l&apos;invitation. Observe ce que cela change.
      </div>
    );
  }

  if (surprise.kind === "constellation" || surprise.kind === "colorPulse" || surprise.kind === "soundlessBeat") {
    return (
      <div className="mt-6">
        <SurpriseVisual surprise={surprise} />
      </div>
    );
  }

  return null;
}
