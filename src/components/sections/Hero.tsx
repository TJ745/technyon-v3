"use client";

import { motion, type Variants } from "framer-motion";
import { ChevronDown, ShoppingBag, Layers } from "lucide-react";
import Link from "next/link";
import { HERO } from "@/lib/constants";

const particleConfigs = [
  { top: "15%", left: "8%", size: 3, delay: 0, dx: 50, dy: -100 },
  { top: "25%", left: "15%", size: 2, delay: 1.2, dx: -40, dy: -80 },
  { top: "60%", left: "5%", size: 4, delay: 0.7, dx: 70, dy: -120 },
  { top: "75%", left: "20%", size: 2, delay: 2.1, dx: 30, dy: -90 },
  { top: "40%", left: "88%", size: 3, delay: 0.4, dx: -60, dy: -110 },
  { top: "20%", left: "80%", size: 2, delay: 1.8, dx: 40, dy: -80 },
  { top: "70%", left: "92%", size: 4, delay: 0.9, dx: -50, dy: -100 },
  { top: "85%", left: "75%", size: 2, delay: 2.5, dx: -30, dy: -70 },
  { top: "50%", left: "50%", size: 2, delay: 3, dx: 20, dy: -60 },
  { top: "10%", left: "45%", size: 3, delay: 1.5, dx: -45, dy: -90 },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden">
      {/* Animated radial background */}
      <div
        className="animate-radial-pulse pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 65% 40%, rgba(128,0,32,0.28) 0%, transparent 65%), radial-gradient(ellipse 50% 40% at 15% 70%, rgba(200,0,58,0.12) 0%, transparent 55%), radial-gradient(ellipse 40% 50% at 80% 80%, rgba(212,168,67,0.06) 0%, transparent 50%)",
        }}
      />

      {/* Floating particles */}
      {particleConfigs.map((p, i) => (
        <span
          key={i}
          className="pointer-events-none absolute rounded-full"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            background: i % 3 === 0 ? "#d4a843" : i % 3 === 1 ? "#c8003a" : "#800020",
            boxShadow: `0 0 ${p.size * 3}px currentColor`,
            animation: `particle-drift ${5 + i * 0.8}s ${p.delay}s ease-in-out infinite`,
            "--dx": `${p.dx}px`,
            "--dy": `${p.dy}px`,
          } as React.CSSProperties}
        />
      ))}

      {/* Grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(200,0,58,1) 1px, transparent 1px), linear-gradient(90deg, rgba(200,0,58,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 lg:px-12">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left: copy */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            {/* Badge */}
            <motion.div variants={fadeUpVariant}>
              <span
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-widest uppercase"
                style={{
                  background: "rgba(128,0,32,0.15)",
                  border: "1px solid rgba(200,0,58,0.3)",
                  color: "#d4a843",
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: "#d4a843", boxShadow: "0 0 6px #d4a843" }}
                />
                {HERO.badge}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUpVariant}
              className="font-display text-5xl font-light leading-[1.05] tracking-tight text-[#f5f0f2] md:text-6xl lg:text-7xl"
            >
              {HERO.headline.line1}
              <br />
              <span className="text-gradient-gold font-semibold italic">
                {HERO.headline.highlight}
              </span>
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #f5f0f2 0%, #c8003a 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {HERO.headline.line3}
              </span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              variants={fadeUpVariant}
              className="max-w-lg text-lg leading-relaxed"
              style={{ color: "#a08890" }}
            >
              {HERO.subheadline}
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUpVariant} className="flex flex-wrap gap-4">
              <a
                href={HERO.cta.primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, #800020 0%, #c8003a 100%)",
                  color: "#f5f0f2",
                  boxShadow: "0 4px 24px rgba(128,0,32,0.4)",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.boxShadow = "0 8px 32px rgba(200,0,58,0.5)";
                  el.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.boxShadow = "0 4px 24px rgba(128,0,32,0.4)";
                  el.style.transform = "translateY(0)";
                }}
              >
                <ShoppingBag className="h-4 w-4" />
                {HERO.cta.primary}
              </a>

              <Link
                href={HERO.cta.secondaryHref}
                className="flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300"
                style={{
                  background: "rgba(128,0,32,0.08)",
                  border: "1px solid rgba(200,0,58,0.3)",
                  color: "#f5f0f2",
                  backdropFilter: "blur(10px)",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "rgba(200,0,58,0.6)";
                  el.style.background = "rgba(128,0,32,0.18)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "rgba(200,0,58,0.3)";
                  el.style.background = "rgba(128,0,32,0.08)";
                }}
              >
                <Layers className="h-4 w-4" style={{ color: "#d4a843" }} />
                {HERO.cta.secondary}
              </Link>
            </motion.div>

            {/* Trust signals */}
            <motion.div variants={fadeUpVariant} className="flex items-center gap-6 pt-2">
              {HERO.trustStats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span
                    className="font-display text-xl font-semibold"
                    style={{ color: "#d4a843" }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-xs" style={{ color: "#a08890" }}>
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: 3D product mockup */}
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="relative flex items-center justify-center"
          >
            {/* Outer glow ring */}
            <div
              className="animate-pulse-glow absolute rounded-full"
              style={{
                width: 420,
                height: 420,
                background:
                  "radial-gradient(circle, rgba(128,0,32,0.15) 0%, transparent 70%)",
              }}
            />

            {/* 3D floating projector mockup */}
            <div className="animate-float relative z-10" style={{ perspective: "800px" }}>
              <div
                className="relative rounded-2xl"
                style={{
                  width: 320,
                  height: 240,
                  background:
                    "linear-gradient(135deg, rgba(128,0,32,0.25) 0%, rgba(10,0,5,0.9) 50%, rgba(200,0,58,0.15) 100%)",
                  border: "1px solid rgba(200,0,58,0.35)",
                  backdropFilter: "blur(20px)",
                  boxShadow:
                    "0 0 60px rgba(128,0,32,0.35), 0 30px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)",
                  transform: "perspective(800px) rotateY(-12deg) rotateX(5deg)",
                }}
              >
                {/* Lens circle */}
                <div
                  className="absolute left-8 top-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    width: 88,
                    height: 88,
                    background:
                      "radial-gradient(circle at 35% 35%, rgba(212,168,67,0.3) 0%, rgba(128,0,32,0.6) 40%, #0a0005 70%)",
                    border: "2px solid rgba(212,168,67,0.25)",
                    boxShadow:
                      "0 0 30px rgba(212,168,67,0.2), inset 0 0 20px rgba(128,0,32,0.4)",
                  }}
                >
                  <div
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{
                      width: 48,
                      height: 48,
                      background:
                        "radial-gradient(circle at 40% 40%, rgba(212,168,67,0.15) 0%, rgba(10,0,5,0.95) 60%)",
                      border: "1px solid rgba(212,168,67,0.2)",
                    }}
                  />
                </div>

                {/* Body detail lines */}
                <div className="absolute right-6 top-6 flex flex-col gap-2">
                  {[60, 40, 50].map((w, i) => (
                    <div
                      key={i}
                      className="rounded-full"
                      style={{
                        width: w,
                        height: 3,
                        background: `rgba(200,0,58,${0.2 + i * 0.1})`,
                        boxShadow: `0 0 4px rgba(200,0,58,${0.3 + i * 0.1})`,
                      }}
                    />
                  ))}
                </div>

                {/* Vent lines */}
                <div className="absolute bottom-5 right-6 flex gap-1.5">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="rounded-full"
                      style={{ width: 2, height: 28, background: "rgba(160,136,144,0.25)" }}
                    />
                  ))}
                </div>

                {/* Brand label */}
                <div
                  className="absolute bottom-4 left-8 font-display text-xs font-semibold tracking-widest uppercase"
                  style={{ color: "rgba(212,168,67,0.6)" }}
                >
                  TECHNYON
                </div>

                {/* Beam projection */}
                <div
                  className="absolute -right-20 top-1/2 -translate-y-1/2"
                  style={{
                    width: 80,
                    height: 140,
                    background:
                      "linear-gradient(90deg, rgba(212,168,67,0.12) 0%, rgba(212,168,67,0.04) 60%, transparent 100%)",
                    clipPath: "polygon(0 30%, 100% 0%, 100% 100%, 0 70%)",
                  }}
                />
              </div>

              {/* Drop shadow */}
              <div
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-full"
                style={{
                  width: 260,
                  height: 20,
                  background: "radial-gradient(ellipse, rgba(128,0,32,0.4) 0%, transparent 70%)",
                  filter: "blur(8px)",
                }}
              />
            </div>

            {/* Floating feature chips */}
            {HERO.featureChips.map((chip, i) => (
              <motion.div
                key={chip}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 + i * 0.2, duration: 0.6 }}
                className={`absolute rounded-xl px-4 py-2 ${i === 0 ? "-top-4 right-4" : "-bottom-2 left-4"}`}
                style={{
                  background: "rgba(128,0,32,0.12)",
                  border: "1px solid rgba(200,0,58,0.25)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <span
                  className="text-xs font-semibold"
                  style={{ color: i === 0 ? "#d4a843" : "#f5f0f2" }}
                >
                  {chip}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="animate-scroll-bounce absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest uppercase" style={{ color: "#a08890" }}>
          {HERO.scrollLabel}
        </span>
        <ChevronDown className="h-5 w-5" style={{ color: "#800020" }} />
      </motion.div>
    </section>
  );
}
