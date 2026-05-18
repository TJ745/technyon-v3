"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { STATS, type Stat } from "@/lib/constants";

function useCountUp(target: number, duration: number, start: boolean, decimals = 0) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    const startTime = performance.now();

    function easeOutCubic(t: number) {
      return 1 - Math.pow(1 - t, 3);
    }

    function update(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = target * easeOutCubic(progress);
      setCount(parseFloat(current.toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }, [start, target, duration, decimals]);

  return count;
}

function StatItem({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const count = useCountUp(stat.value, 2000, isInView, stat.decimals ?? 0);

  const formattedCount =
    stat.value >= 1000
      ? count.toLocaleString("en-US")
      : stat.decimals
      ? count.toFixed(stat.decimals)
      : count.toString();

  return (
    <div ref={ref} className="flex flex-col items-center gap-2 px-8 py-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.8 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <span
          className="font-display text-5xl font-semibold md:text-6xl lg:text-7xl"
          style={{ color: "#d4a843" }}
        >
          {stat.prefix}
          {formattedCount}
          {stat.suffix}
        </span>
      </motion.div>
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-sm font-medium tracking-wide uppercase"
        style={{ color: "#a08890" }}
      >
        {stat.label}
      </motion.span>
    </div>
  );
}

export default function Stats() {
  return (
    <section id="stats" className="relative overflow-hidden py-6">
      <div
        className="relative mx-auto max-w-7xl px-6 lg:px-12"
        style={{
          background: "rgba(128,0,32,0.07)",
          border: "1px solid rgba(200,0,58,0.18)",
          borderRadius: "1.5rem",
        }}
      >
        {/* Background glow */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{
            background:
              "radial-gradient(ellipse 80% 100% at 50% 50%, rgba(128,0,32,0.12) 0%, transparent 70%)",
          }}
        />

        {/* Top accent line */}
        <div
          className="absolute left-1/2 top-0 h-0.5 w-2/3 -translate-x-1/2 rounded-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(200,0,58,0.5), transparent)",
          }}
        />

        <div className="relative z-10 grid grid-cols-2 divide-x divide-[rgba(200,0,58,0.15)] lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={i >= 2 ? "border-t border-[rgba(200,0,58,0.15)] lg:border-t-0" : ""}
            >
              <StatItem stat={stat} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
