"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import type { Surprise } from "../lib/surprises";

interface SurpriseVisualProps {
  surprise: Surprise;
}

export function SurpriseVisual({ surprise }: SurpriseVisualProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (surprise.kind !== "constellation" || !canvasRef.current) {
      return;
    }
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const { points = [], links = [] } = (surprise.payload ?? {}) as {
      points: Array<{ x: number; y: number }>;
      links: Array<[number, number]>;
    };

    const ratio = window.devicePixelRatio ?? 1;
    const width = canvas.clientWidth * ratio;
    const height = canvas.clientHeight * ratio;
    canvas.width = width;
    canvas.height = height;
    ctx.scale(ratio, ratio);

    ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    ctx.fillStyle = "rgba(14, 23, 42, 0.85)";
    ctx.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);

    ctx.strokeStyle = "rgba(139, 92, 246, 0.8)";
    ctx.lineWidth = 1.2;
    links.forEach(([a, b]) => {
      const pointA = points[a];
      const pointB = points[b];
      if (!pointA || !pointB) return;
      ctx.beginPath();
      ctx.moveTo(pointA.x * canvas.clientWidth, pointA.y * canvas.clientHeight);
      ctx.lineTo(pointB.x * canvas.clientWidth, pointB.y * canvas.clientHeight);
      ctx.stroke();
    });

    points.forEach(({ x, y }) => {
      ctx.beginPath();
      ctx.arc(x * canvas.clientWidth, y * canvas.clientHeight, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(96, 165, 250, 0.8)";
      ctx.fill();
      const gradient = ctx.createRadialGradient(
        x * canvas.clientWidth,
        y * canvas.clientHeight,
        0,
        x * canvas.clientWidth,
        y * canvas.clientHeight,
        35
      );
      gradient.addColorStop(0, "rgba(96, 165, 250, 0.35)");
      gradient.addColorStop(1, "rgba(15, 23, 42, 0)");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x * canvas.clientWidth, y * canvas.clientHeight, 35, 0, Math.PI * 2);
      ctx.fill();
    });
  }, [surprise]);

  if (surprise.kind === "constellation") {
    return (
      <canvas
        ref={canvasRef}
        className="h-48 w-full rounded-xl border border-slate-800/60 bg-slate-900/60"
      />
    );
  }

  if (surprise.kind === "colorPulse") {
    const { colors = [], seed } = (surprise.payload ?? {}) as {
      colors: string[];
      seed: string;
    };
    const gradient = `radial-gradient(circle at 30% 30%, ${colors[0]}, transparent 55%), radial-gradient(circle at 70% 40%, ${colors[1]}, transparent 62%), radial-gradient(circle at 50% 70%, ${colors[2]}, transparent 50%)`;

    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-slate-800/60 bg-slate-950/60">
        <motion.div
          key={seed}
          className="absolute inset-0"
          style={{ backgroundImage: gradient }}
          initial={{ scale: 0.8, opacity: 0.2 }}
          animate={{ scale: 1.05, opacity: 1 }}
          transition={{ duration: 2.6, ease: "easeInOut" }}
        />
      </div>
    );
  }

  if (surprise.kind === "soundlessBeat") {
    const { tempo = 90 } = (surprise.payload ?? {}) as { tempo: number };
    const delay = 60_000 / tempo;
    return (
      <div className="relative flex h-48 w-full items-center justify-center gap-1 overflow-hidden rounded-xl border border-slate-800/60 bg-slate-950/40">
        {Array.from({ length: 21 }).map((_, index) => (
          <motion.div
            key={`${surprise.id}-${index}`}
            className="h-24 w-2 rounded-full bg-gradient-to-b from-purple-400/70 via-sky-400/70 to-emerald-400/60"
            animate={{
              scaleY: [0.4, 1.2, 0.4],
              opacity: [0.25, 1, 0.25]
            }}
            transition={{
              repeat: Infinity,
              duration: (delay / 1000) * 1.4,
              ease: "easeInOut",
              delay: (index / 21) * 0.9
            }}
          />
        ))}
      </div>
    );
  }

  return null;
}
