"use client";

import { motion, type Variants } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { ABOUT, ABOUT_FEATURES } from "@/lib/constants";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-32">
      {/* Background accent */}
      <div
        className="pointer-events-none absolute left-0 top-0 h-full w-1/2 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 0% 50%, rgba(128,0,32,0.18) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col items-center text-center"
        >
          <span
            className="mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-medium tracking-widest uppercase"
            style={{
              background: "rgba(128,0,32,0.15)",
              border: "1px solid rgba(200,0,58,0.25)",
              color: "#d4a843",
            }}
          >
            {ABOUT.badge}
          </span>
          <h2
            className="font-display text-4xl font-light leading-tight md:text-5xl lg:text-6xl"
            style={{ color: "#f5f0f2" }}
          >
            Why Technyon{" "}
            <span className="font-semibold italic text-gradient-gold">Stands Apart</span>
          </h2>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-6 md:grid-cols-3"
        >
          {ABOUT_FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div key={feature.title} variants={fadeUpVariant}>
                <GlassCard
                  className="group flex h-full flex-col gap-5 p-8"
                  glowOnHover
                >
                  {/* Icon */}
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background: feature.iconBg,
                      border: `1px solid ${feature.iconBorder}`,
                      boxShadow: `0 0 20px ${feature.glow}30`,
                    }}
                  >
                    <Icon
                      className="h-6 w-6 transition-all duration-300 group-hover:drop-shadow-lg"
                      style={{ color: feature.color }}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-3">
                    <h3
                      className="font-display text-2xl font-semibold"
                      style={{ color: "#f5f0f2" }}
                    >
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "#a08890" }}>
                      {feature.description}
                    </p>
                  </div>

                  {/* Bottom accent line */}
                  <div
                    className="mt-auto h-0.5 w-0 rounded-full transition-all duration-500 group-hover:w-full"
                    style={{
                      background: `linear-gradient(90deg, ${feature.color}, transparent)`,
                    }}
                  />
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Brand story */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-16 max-w-3xl text-center"
        >
          <div
            className="rounded-2xl px-8 py-10"
            style={{
              background: "rgba(128,0,32,0.06)",
              border: "1px solid rgba(200,0,58,0.15)",
            }}
          >
            <span
              className="mb-4 block font-display text-lg italic"
              style={{ color: "#d4a843" }}
            >
              {ABOUT.story.label}
            </span>
            <p className="text-base leading-relaxed md:text-lg" style={{ color: "#a08890" }}>
              {ABOUT.story.text}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
