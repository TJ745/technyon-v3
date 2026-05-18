"use client";

import { motion, type Variants } from "framer-motion";
import { Star, Quote } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import { TESTIMONIALS, TESTIMONIALS_SECTION } from "@/lib/constants";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-24 md:py-32"
      style={{
        background:
          "linear-gradient(180deg, transparent 0%, rgba(128,0,32,0.07) 30%, rgba(128,0,32,0.07) 70%, transparent 100%)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(128,0,32,0.1) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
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
            {TESTIMONIALS_SECTION.badge}
          </span>
          <h2
            className="font-display text-4xl font-light leading-tight md:text-5xl lg:text-6xl"
            style={{ color: "#f5f0f2" }}
          >
            What Our{" "}
            <span className="font-semibold italic text-gradient-gold">Customers Say</span>
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed" style={{ color: "#a08890" }}>
            {TESTIMONIALS_SECTION.subheading}
          </p>
        </motion.div>

        {/* Testimonial cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-6 md:grid-cols-3"
        >
          {TESTIMONIALS.map((t) => (
            <motion.div key={t.id} variants={cardVariants} className="flex">
              <GlassCard className="group flex w-full flex-col gap-5 p-7" glowOnHover>
                {/* Quote icon */}
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{
                    background: t.bgColor,
                    border: `1px solid ${t.accentColor}30`,
                  }}
                >
                  <Quote className="h-4 w-4" style={{ color: t.accentColor }} />
                </div>

                {/* Stars */}
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-current"
                      style={{ color: "#d4a843" }}
                    />
                  ))}
                </div>

                {/* Quote text */}
                <p className="flex-1 text-sm leading-relaxed" style={{ color: "#c8b8be" }}>
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Divider */}
                <div
                  className="h-px w-full"
                  style={{
                    background: `linear-gradient(90deg, ${t.accentColor}40, transparent)`,
                  }}
                />

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold"
                    style={{
                      background: `linear-gradient(135deg, ${t.accentColor}30 0%, rgba(10,0,5,0.9) 100%)`,
                      border: `1px solid ${t.accentColor}40`,
                      color: t.accentColor,
                    }}
                  >
                    {t.initials}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold" style={{ color: "#f5f0f2" }}>
                      {t.name}
                    </span>
                    <span className="text-xs" style={{ color: "#a08890" }}>
                      {t.badge}
                    </span>
                  </div>
                </div>

                {/* Product tag */}
                <div
                  className="rounded-lg px-3 py-2 text-xs font-medium"
                  style={{
                    background: "rgba(128,0,32,0.1)",
                    border: "1px solid rgba(200,0,58,0.15)",
                    color: "#a08890",
                  }}
                >
                  Purchased:{" "}
                  <span style={{ color: t.accentColor }}>{t.product}</span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 flex flex-col items-center gap-3"
        >
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-current" style={{ color: "#d4a843" }} />
            ))}
          </div>
          <p className="text-sm" style={{ color: "#a08890" }}>
            <span className="font-semibold" style={{ color: "#d4a843" }}>
              {TESTIMONIALS_SECTION.averageRating}/5
            </span>{" "}
            average across{" "}
            <span className="font-semibold" style={{ color: "#f5f0f2" }}>
              {TESTIMONIALS_SECTION.totalReviews}
            </span>{" "}
            verified Amazon reviews
          </p>
        </motion.div>
      </div>
    </section>
  );
}
