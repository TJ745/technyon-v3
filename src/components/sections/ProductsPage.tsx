"use client";

import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Star, ExternalLink } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  PRODUCTS_PAGE,
  type Product,
} from "@/lib/constants";

// ── Animation variants ────────────────────────────────────────────────────────

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

// ── Star rating ───────────────────────────────────────────────────────────────

function StarRating({ count }: { count: number }) {
  const pct = (count / 5) * 100;
  return (
    <div className="relative flex gap-0.5">
      {/* Empty star layer */}
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="h-3.5 w-3.5"
          style={{ color: "rgba(212,168,67,0.25)", fill: "transparent" }}
        />
      ))}
      {/* Filled star layer — clipped to exact rating width */}
      <div
        className="absolute inset-0 flex gap-0.5 overflow-hidden"
        style={{ width: `${pct}%` }}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className="h-3.5 w-3.5 shrink-0"
            style={{ color: "#d4a843", fill: "#d4a843" }}
          />
        ))}
      </div>
    </div>
  );
}

// ── Product card ──────────────────────────────────────────────────────────────

function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div
      layout
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="flex"
    >
      <GlassCard className="group flex w-full flex-col overflow-hidden" glowOnHover>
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
          {/* Flagship badge */}
          {product.featured && (
            <div
              className="absolute right-3 top-3 rounded-full px-2.5 py-1 text-xs font-medium"
              style={{
                background: "rgba(212,168,67,0.15)",
                border: "1px solid rgba(212,168,67,0.3)",
                color: "#d4a843",
                backdropFilter: "blur(8px)",
                zIndex: 10,
              }}
            >
              Flagship
            </div>
          )}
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

          <p className="text-sm leading-relaxed" style={{ color: "#a08890" }}>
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
                el.style.background = "linear-gradient(135deg, #800020 0%, #c8003a 100%)";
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
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<"all" | "projector" | "massagegun">(
    "all"
  );

  const filtered =
    activeCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.categoryId === activeCategory);

  const counts = {
    all: PRODUCTS.length,
    projector: PRODUCTS.filter((p) => p.categoryId === "projector").length,
    massagegun: PRODUCTS.filter((p) => p.categoryId === "massagegun").length,
  };

  return (
    <section className="relative min-h-screen overflow-hidden py-32 md:py-40">
      {/* Background ambient */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 20% 20%, rgba(128,0,32,0.1) 0%, transparent 60%), radial-gradient(ellipse 50% 60% at 80% 80%, rgba(200,0,58,0.07) 0%, transparent 55%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate="visible"
          className="mb-12 flex flex-col items-center text-center"
        >
          <span
            className="mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-medium tracking-widest uppercase"
            style={{
              background: "rgba(128,0,32,0.15)",
              border: "1px solid rgba(200,0,58,0.25)",
              color: "#d4a843",
            }}
          >
            {PRODUCTS_PAGE.badge}
          </span>
          <h1
            className="font-display text-4xl font-light leading-tight md:text-5xl lg:text-6xl"
            style={{ color: "#f5f0f2" }}
          >
            All{" "}
            <span className="font-semibold italic text-gradient-gold">Products</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed" style={{ color: "#a08890" }}>
            {PRODUCTS_PAGE.subheading}
          </p>
        </motion.div>

        {/* Category filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-10 flex justify-center"
        >
          <div
            className="flex gap-1 rounded-2xl p-1"
            style={{
              background: "rgba(128,0,32,0.08)",
              border: "1px solid rgba(200,0,58,0.15)",
            }}
          >
            {PRODUCT_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              const count = counts[cat.id as keyof typeof counts];
              return (
                <button
                  key={cat.id}
                  onClick={() =>
                    setActiveCategory(cat.id as "all" | "projector" | "massagegun")
                  }
                  className="relative flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-colors duration-200"
                  style={{ color: isActive ? "#f5f0f2" : "#a08890" }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="category-pill"
                      className="absolute inset-0 rounded-xl"
                      style={{
                        background: "linear-gradient(135deg, #800020 0%, #c8003a 100%)",
                        boxShadow: "0 4px 16px rgba(128,0,32,0.4)",
                      }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                  <span
                    className="relative z-10 rounded-full px-1.5 py-0.5 text-xs font-semibold"
                    style={{
                      background: isActive
                        ? "rgba(255,255,255,0.15)"
                        : "rgba(128,0,32,0.15)",
                      color: isActive ? "#f5f0f2" : "#d4a843",
                    }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Product count */}
        <motion.p
          key={activeCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="mb-8 text-center text-sm"
          style={{ color: "#a08890" }}
        >
          Showing{" "}
          <span style={{ color: "#f5f0f2", fontWeight: 500 }}>{filtered.length}</span>{" "}
          {filtered.length === 1 ? "product" : "products"}
        </motion.p>

        {/* Product grid */}
        <motion.div
          layout
          variants={gridVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
