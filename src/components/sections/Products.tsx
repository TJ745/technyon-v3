"use client";

import { motion, type Variants } from "framer-motion";
import { Star, ExternalLink, ArrowRight } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import Link from "next/link";
import { PRODUCTS, PRODUCTS_SECTION } from "@/lib/constants";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

function StarRating({ count }: { count: number }) {
  const pct = (count / 5) * 100;
  return (
    <div className="relative flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="h-4 w-4"
          style={{ color: "rgba(212,168,67,0.25)", fill: "transparent" }}
        />
      ))}
      <div
        className="absolute inset-0 flex gap-0.5 overflow-hidden"
        style={{ width: `${pct}%` }}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className="h-4 w-4 shrink-0"
            style={{ color: "#d4a843", fill: "#d4a843" }}
          />
        ))}
      </div>
    </div>
  );
}

export default function Products() {
  return (
    <section id="products" className="relative overflow-hidden py-24 md:py-32">
      <div
        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-25"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 100% 50%, rgba(128,0,32,0.2) 0%, transparent 70%)",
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
            {PRODUCTS_SECTION.badge}
          </span>
          <h2
            className="font-display text-4xl font-light leading-tight md:text-5xl lg:text-6xl"
            style={{ color: "#f5f0f2" }}
          >
            Our{" "}
            <span className="font-semibold italic text-gradient-gold">
              {PRODUCTS_SECTION.heading.replace("Our ", "")}
            </span>
          </h2>
          <p
            className="mt-4 max-w-xl text-base leading-relaxed"
            style={{ color: "#a08890" }}
          >
            {PRODUCTS_SECTION.subheading}
          </p>
        </motion.div>

        {/* Product cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {PRODUCTS.filter((p) => p.featured).map((product) => (
            <motion.div
              key={product.id}
              variants={cardVariants}
              className="flex"
            >
              <GlassCard
                className="group flex w-full flex-col overflow-hidden"
                glowOnHover
              >
                {/* Product image */}
                <div
                  className="relative overflow-hidden"
                  style={{
                    height: 200,
                    background: product.gradient,
                    borderBottom: `1px solid ${product.accentColor}20`,
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                      padding: "16px",
                      boxSizing: "border-box",
                    }}
                  />
                  {/* Category badge */}
                  <div
                    className="absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-medium"
                    style={{
                      background: "rgba(10,0,5,0.75)",
                      border: `1px solid ${product.accentColor}40`,
                      color: product.accentColor,
                      backdropFilter: "blur(8px)",
                      zIndex: 10,
                    }}
                  >
                    {product.category}
                  </div>
                </div>

                {/* Card body */}
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div>
                    <h3
                      className="font-display text-xl font-semibold leading-tight"
                      style={{ color: "#f5f0f2" }}
                    >
                      {product.name}
                    </h3>
                    <p
                      className="mt-1 text-sm font-medium italic"
                      style={{ color: product.accentColor }}
                    >
                      {product.tagline}
                    </p>
                  </div>

                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "#a08890" }}
                  >
                    {product.description}
                  </p>

                  {/* Feature pills */}
                  <div className="flex flex-wrap gap-2">
                    {product.features.map((f) => (
                      <span
                        key={f}
                        className="rounded-full px-2.5 py-1 text-xs font-medium"
                        style={{
                          background: "rgba(128,0,32,0.12)",
                          border: "1px solid rgba(200,0,58,0.18)",
                          color: "#a08890",
                        }}
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  {/* Star rating */}
                  <div className="flex items-center gap-2">
                    <StarRating count={product.rating} />
                    <span className="text-xs" style={{ color: "#a08890" }}>
                      ({product.reviewCount} reviews)
                    </span>
                  </div>

                  {/* Amazon CTA */}
                  <div className="mt-auto">
                    <a
                      href={product.amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-all duration-300"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(128,0,32,0.3) 0%, rgba(200,0,58,0.2) 100%)",
                        border: "1px solid rgba(200,0,58,0.3)",
                        color: "#f5f0f2",
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLAnchorElement;
                        el.style.background =
                          "linear-gradient(135deg, #800020 0%, #c8003a 100%)";
                        el.style.boxShadow = "0 4px 20px rgba(128,0,32,0.4)";
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLAnchorElement;
                        el.style.background =
                          "linear-gradient(135deg, rgba(128,0,32,0.3) 0%, rgba(200,0,58,0.2) 100%)";
                        el.style.boxShadow = "none";
                      }}
                    >
                      View on Amazon
                      <ExternalLink className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* View all */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 flex justify-center"
        >
          <Link
            href={PRODUCTS_SECTION.viewAllHref}
            className="group flex items-center gap-2.5 rounded-full px-8 py-4 text-sm font-semibold transition-all duration-300"
            style={{
              background: "rgba(128,0,32,0.08)",
              border: "1px solid rgba(200,0,58,0.25)",
              color: "#f5f0f2",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.borderColor = "rgba(200,0,58,0.5)";
              el.style.background = "rgba(128,0,32,0.15)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.borderColor = "rgba(200,0,58,0.25)";
              el.style.background = "rgba(128,0,32,0.08)";
            }}
          >
            {PRODUCTS_SECTION.viewAllLabel}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              style={{ color: "#d4a843" }}
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
