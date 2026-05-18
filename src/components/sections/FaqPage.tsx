"use client";

import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { FAQ_ITEMS, FAQ_CATEGORIES, FAQ_PAGE } from "@/lib/constants";

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const categoryVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function FaqPage() {
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <section className="relative min-h-screen overflow-hidden py-32 md:py-40">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 15% 25%, rgba(128,0,32,0.1) 0%, transparent 60%), radial-gradient(ellipse 50% 60% at 85% 75%, rgba(200,0,58,0.06) 0%, transparent 55%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl px-6 lg:px-8">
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
            {FAQ_PAGE.badge}
          </span>
          <h1
            className="font-display text-4xl font-light leading-tight md:text-5xl"
            style={{ color: "#f5f0f2" }}
          >
            {FAQ_PAGE.heading}{" "}
            <span className="font-semibold italic text-gradient-gold">
              {FAQ_PAGE.headingHighlight}
            </span>
          </h1>
          <p
            className="mt-4 max-w-lg text-base leading-relaxed"
            style={{ color: "#a08890" }}
          >
            {FAQ_PAGE.subheading}
          </p>
        </motion.div>

        {/* FAQ accordion grouped by category */}
        <div className="flex flex-col gap-12">
          {FAQ_CATEGORIES.map((cat, catIdx) => {
            const items = FAQ_ITEMS.filter((item) => item.category === cat);
            return (
              <motion.div
                key={cat}
                variants={categoryVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: catIdx * 0.05 }}
              >
                {/* Category label */}
                <div className="mb-4 flex items-center gap-3">
                  <span
                    className="text-xs font-semibold uppercase tracking-widest"
                    style={{ color: "#d4a843" }}
                  >
                    {cat}
                  </span>
                  <div
                    className="h-px flex-1"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(212,168,67,0.3), transparent)",
                    }}
                  />
                </div>

                {/* Items */}
                <div className="flex flex-col gap-2">
                  {items.map((item) => {
                    const isOpen = openId === item.id;
                    return (
                      <div
                        key={item.id}
                        className="overflow-hidden rounded-2xl transition-colors duration-200"
                        style={{
                          background: isOpen
                            ? "rgba(128,0,32,0.1)"
                            : "rgba(128,0,32,0.05)",
                          border: isOpen
                            ? "1px solid rgba(200,0,58,0.3)"
                            : "1px solid rgba(200,0,58,0.12)",
                        }}
                      >
                        <button
                          onClick={() => setOpenId(isOpen ? null : item.id)}
                          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                        >
                          <span
                            className="text-sm font-medium leading-snug"
                            style={{ color: isOpen ? "#f5f0f2" : "#d4c0c8" }}
                          >
                            {item.question}
                          </span>
                          <motion.span
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            className="shrink-0"
                          >
                            <ChevronDown
                              className="h-4 w-4"
                              style={{ color: isOpen ? "#d4a843" : "#a08890" }}
                            />
                          </motion.span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: "easeOut" }}
                              style={{ overflow: "hidden" }}
                            >
                              <p
                                className="px-6 pb-6 text-sm leading-relaxed"
                                style={{ color: "#a08890" }}
                              >
                                {item.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Related links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid gap-4 sm:grid-cols-2"
        >
          {[
            {
              label: "Warranty Policy",
              href: "/warranty",
              desc: "1-year coverage details",
            },
            {
              label: "Returns & Refunds",
              href: "/returns",
              desc: "30-day hassle-free returns",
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
