"use client";

import { motion, type Variants } from "framer-motion";
import { Check, X, ChevronDown } from "lucide-react";
import Link from "next/link";
import { RETURNS_PAGE } from "@/lib/constants";

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function ReturnsPage() {
  return (
    <section className="relative min-h-screen overflow-hidden py-32 md:py-40">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 20% 30%, rgba(128,0,32,0.1) 0%, transparent 60%), radial-gradient(ellipse 40% 50% at 85% 70%, rgba(200,0,58,0.06) 0%, transparent 55%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate="visible"
          className="mb-14 flex flex-col items-center text-center"
        >
          <span
            className="mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-medium tracking-widest uppercase"
            style={{
              background: "rgba(128,0,32,0.15)",
              border: "1px solid rgba(200,0,58,0.25)",
              color: "#d4a843",
            }}
          >
            {RETURNS_PAGE.badge}
          </span>
          <h1
            className="font-display text-4xl font-light leading-tight md:text-5xl"
            style={{ color: "#f5f0f2" }}
          >
            {RETURNS_PAGE.heading}{" "}
            <span className="font-semibold italic text-gradient-gold">
              {RETURNS_PAGE.headingHighlight}
            </span>
          </h1>
          <p
            className="mt-4 max-w-lg text-base leading-relaxed"
            style={{ color: "#a08890" }}
          >
            {RETURNS_PAGE.subheading}
          </p>
        </motion.div>

        {/* Return window callout */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12 flex flex-col items-center rounded-3xl py-10 text-center"
          style={{
            background:
              "linear-gradient(135deg, rgba(128,0,32,0.15) 0%, rgba(200,0,58,0.08) 100%)",
            border: "1px solid rgba(200,0,58,0.25)",
          }}
        >
          <p
            className="font-display text-7xl font-semibold md:text-8xl"
            style={{
              background:
                "linear-gradient(135deg, #d4a843 0%, #f0c060 50%, #d4a843 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {RETURNS_PAGE.window}
          </p>
          <p className="mt-2 text-sm font-medium" style={{ color: "#a08890" }}>
            {RETURNS_PAGE.windowNote}
          </p>
        </motion.div>

        {/* Return conditions */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2
            className="mb-6 text-xs font-semibold uppercase tracking-widest"
            style={{ color: "#d4a843" }}
          >
            Return Conditions
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {RETURNS_PAGE.conditions.map((condition) => (
              <div
                key={condition.title}
                className="flex items-start gap-4 rounded-2xl p-5"
                style={{
                  background: condition.eligible
                    ? "rgba(128,0,32,0.06)"
                    : "rgba(60,0,15,0.06)",
                  border: condition.eligible
                    ? "1px solid rgba(200,0,58,0.15)"
                    : "1px solid rgba(239,68,68,0.15)",
                }}
              >
                <span
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                  style={
                    condition.eligible
                      ? {
                          background: "rgba(34,197,94,0.15)",
                          border: "1px solid rgba(34,197,94,0.3)",
                        }
                      : {
                          background: "rgba(239,68,68,0.12)",
                          border: "1px solid rgba(239,68,68,0.25)",
                        }
                  }
                >
                  {condition.eligible ? (
                    <Check
                      className="h-3.5 w-3.5"
                      style={{ color: "#22c55e" }}
                    />
                  ) : (
                    <X className="h-3.5 w-3.5" style={{ color: "#ef4444" }} />
                  )}
                </span>
                <div>
                  <p
                    className="mb-1 text-sm font-semibold"
                    style={{
                      color: condition.eligible ? "#f5f0f2" : "#a08890",
                    }}
                  >
                    {condition.title}
                  </p>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "#a08890" }}
                  >
                    {condition.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* How to return */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2
            className="mb-6 text-xs font-semibold uppercase tracking-widest"
            style={{ color: "#d4a843" }}
          >
            How to Return an Item
          </h2>
          <div className="flex flex-col gap-4">
            {RETURNS_PAGE.steps.map((s) => (
              <div
                key={s.step}
                className="flex items-start gap-5 rounded-2xl p-6"
                style={{
                  background: "rgba(128,0,32,0.06)",
                  border: "1px solid rgba(200,0,58,0.15)",
                }}
              >
                <span
                  className="font-display text-3xl font-semibold leading-none shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, #d4a843 0%, #f0c060 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    opacity: 0.6,
                  }}
                >
                  {s.step}
                </span>
                <div>
                  <p
                    className="mb-1 text-sm font-semibold"
                    style={{ color: "#f5f0f2" }}
                  >
                    {s.title}
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "#a08890" }}
                  >
                    {s.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Related links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {[
            { label: "FAQ", href: "/faq", desc: "Common questions answered" },
            {
              label: "Warranty Policy",
              href: "/warranty",
              desc: "1-year coverage details",
            },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-center justify-between rounded-2xl px-6 py-4 transition-colors duration-200"
              style={{
                background: "rgba(128,0,32,0.06)",
                border: "1px solid rgba(200,0,58,0.15)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = "rgba(128,0,32,0.12)";
                el.style.borderColor = "rgba(200,0,58,0.3)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.background = "rgba(128,0,32,0.06)";
                el.style.borderColor = "rgba(200,0,58,0.15)";
              }}
            >
              <div>
                <p className="text-sm font-medium" style={{ color: "#f5f0f2" }}>
                  {link.label}
                </p>
                <p className="text-xs" style={{ color: "#a08890" }}>
                  {link.desc}
                </p>
              </div>
              <ChevronDown
                className="-rotate-90 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                style={{ color: "#d4a843" }}
              />
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
