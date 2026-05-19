"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import Link from "next/link";
import { ShoppingBag, Menu, X } from "lucide-react";
import { NAV_LINKS, NAVBAR, SITE } from "@/lib/constants";

// ── Active-section detection ──────────────────────────────────────────────────
// Derives section IDs from NAV_LINKS, e.g. "/#about" → "about".
// "/" (home) is excluded — home is active when no other section has been scrolled past.
const SECTION_IDS = NAV_LINKS.filter((l) => l.href.startsWith("/#")).map((l) =>
  l.href.slice(2),
);
const NAV_HEIGHT = 80; // px — offset used when determining which section is active

function getActiveSection(): string {
  let active = ""; // "" means top of page / Home is active
  for (const id of SECTION_IDS) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= NAV_HEIGHT) {
      active = id;
    }
  }
  return active;
}

function isLinkActive(href: string, active: string): boolean {
  if (href === "/") return active === "";
  return href === `/#${active}`;
}

// ── Drawer animation variants ─────────────────────────────────────────────────
const drawerVariants: Variants = {
  hidden: { opacity: 0, y: -8, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.2,
      ease: "easeOut",
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.98,
    transition: { duration: 0.15, ease: "easeIn" },
  },
};

const drawerItemVariants: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.2, ease: "easeOut" } },
};

// ── Component ─────────────────────────────────────────────────────────────────

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  // Scroll: glass effect + active section
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
      setActiveSection(getActiveSection());
    }
    onScroll(); // run once on mount to set initial state
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer on Escape key
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const toggleMobile = useCallback(() => setMobileOpen((v) => !v), []);

  return (
    <>
      {/* ── Fixed header ─────────────────────────────────────────────────── */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        className="fixed left-0 right-0 top-0 z-50"
        style={{
          background: scrolled ? "rgba(10,0,5,0.88)" : "transparent",
          backdropFilter: scrolled ? "blur(24px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(24px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(200,0,58,0.18)"
            : "1px solid transparent",
          boxShadow: scrolled ? "0 4px 40px rgba(0,0,0,0.35)" : "none",
          transition:
            "background 0.4s ease, backdrop-filter 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease",
        }}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-12">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2 outline-none"
            onClick={closeMobile}
          >
            <div className="flex flex-col leading-none">
              <span
                className="font-display text-xl font-semibold tracking-[0.12em]"
                style={{ color: "#f5f0f2" }}
              >
                TECH
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, #d4a843 0%, #f0c060 50%, #d4a843 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  NYON
                </span>
              </span>
            </div>
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.href, activeSection);
              return (
                <li key={link.href}>
                  {link.href.startsWith("/#") ? (
                    <a
                      href={link.href}
                      className="relative flex flex-col items-center px-4 py-2 text-sm font-medium tracking-wide outline-none transition-colors duration-200"
                      style={{ color: active ? "#f5f0f2" : "#a08890" }}
                      onMouseEnter={(e) => {
                        if (!active)
                          (e.currentTarget as HTMLAnchorElement).style.color =
                            "#d4c0c8";
                      }}
                      onMouseLeave={(e) => {
                        if (!active)
                          (e.currentTarget as HTMLAnchorElement).style.color =
                            "#a08890";
                      }}
                    >
                      {link.label}
                      {active && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute -bottom-0.5 left-1/2 h-0.5 -translate-x-1/2 rounded-full"
                          style={{ width: 20, background: "#d4a843" }}
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      )}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={
                        link.href === "/"
                          ? () => window.scrollTo({ top: 0, behavior: "smooth" })
                          : undefined
                      }
                      className="relative flex flex-col items-center px-4 py-2 text-sm font-medium tracking-wide outline-none transition-colors duration-200"
                      style={{ color: active ? "#f5f0f2" : "#a08890" }}
                      onMouseEnter={(e) => {
                        if (!active)
                          (e.currentTarget as HTMLAnchorElement).style.color =
                            "#d4c0c8";
                      }}
                      onMouseLeave={(e) => {
                        if (!active)
                          (e.currentTarget as HTMLAnchorElement).style.color =
                            "#a08890";
                      }}
                    >
                      {link.label}
                      {active && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute -bottom-0.5 left-1/2 h-0.5 -translate-x-1/2 rounded-full"
                          style={{ width: 20, background: "#d4a843" }}
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      )}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA + mobile hamburger */}
          <div className="flex items-center gap-3">
            {/* Desktop CTA */}
            <a
              href={NAVBAR.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold tracking-wide transition-all duration-300 md:flex"
              style={{
                background: "linear-gradient(135deg, #800020 0%, #c8003a 100%)",
                color: "#f5f0f2",
                boxShadow: "0 2px 16px rgba(128,0,32,0.35)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.boxShadow = "0 4px 28px rgba(200,0,58,0.5)";
                el.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.boxShadow = "0 2px 16px rgba(128,0,32,0.35)";
                el.style.transform = "translateY(0)";
              }}
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              {NAVBAR.cta.label}
            </a>

            {/* Hamburger — mobile only */}
            <button
              onClick={toggleMobile}
              aria-label={
                mobileOpen ? NAVBAR.menuCloseLabel : NAVBAR.menuOpenLabel
              }
              aria-expanded={mobileOpen}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl outline-none transition-colors duration-200 md:hidden"
              style={{
                background: mobileOpen
                  ? "rgba(128,0,32,0.25)"
                  : "rgba(128,0,32,0.1)",
                border: "1px solid rgba(200,0,58,0.25)",
                color: "#f5f0f2",
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="flex"
                  >
                    <X className="h-4 w-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="flex"
                  >
                    <Menu className="h-4 w-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* ── Mobile drawer ─────────────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 md:hidden"
              style={{
                background: "rgba(0,0,0,0.55)",
                backdropFilter: "blur(6px)",
              }}
              onClick={closeMobile}
              aria-hidden="true"
            />

            {/* Drawer card */}
            <motion.div
              key="drawer"
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed left-4 right-4 top-18 z-50 overflow-hidden rounded-2xl md:hidden"
              style={{
                background: "rgba(10,0,5,0.96)",
                border: "1px solid rgba(200,0,58,0.2)",
                backdropFilter: "blur(28px)",
                WebkitBackdropFilter: "blur(28px)",
                boxShadow:
                  "0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(200,0,58,0.08) inset",
              }}
            >
              {/* Top accent line */}
              <div
                className="h-px w-full"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(200,0,58,0.5), rgba(212,168,67,0.3), rgba(200,0,58,0.5), transparent)",
                }}
              />

              <div className="flex flex-col gap-1 p-4">
                {/* Nav links */}
                {NAV_LINKS.map((link) => {
                  const active = isLinkActive(link.href, activeSection);
                  return (
                    <motion.div key={link.href} variants={drawerItemVariants}>
                      {link.href.startsWith("/#") ? (
                        <a
                          href={link.href}
                          onClick={closeMobile}
                          className="flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium tracking-wide transition-colors duration-150"
                          style={{
                            background: active
                              ? "rgba(128,0,32,0.18)"
                              : "transparent",
                            color: active ? "#f5f0f2" : "#a08890",
                            border: active
                              ? "1px solid rgba(200,0,58,0.25)"
                              : "1px solid transparent",
                          }}
                        >
                          {link.label}
                          {active && (
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{
                                background: "#d4a843",
                                boxShadow: "0 0 6px #d4a843",
                              }}
                            />
                          )}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          onClick={() => {
                            if (link.href === "/") window.scrollTo({ top: 0, behavior: "smooth" });
                            closeMobile();
                          }}
                          className="flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium tracking-wide transition-colors duration-150"
                          style={{
                            background: active
                              ? "rgba(128,0,32,0.18)"
                              : "transparent",
                            color: active ? "#f5f0f2" : "#a08890",
                            border: active
                              ? "1px solid rgba(200,0,58,0.25)"
                              : "1px solid transparent",
                          }}
                        >
                          {link.label}
                          {active && (
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{
                                background: "#d4a843",
                                boxShadow: "0 0 6px #d4a843",
                              }}
                            />
                          )}
                        </Link>
                      )}
                    </motion.div>
                  );
                })}

                {/* Divider */}
                <div
                  className="my-2 h-px w-full"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(200,0,58,0.2), transparent)",
                  }}
                />

                {/* Mobile CTA */}
                <motion.div variants={drawerItemVariants}>
                  <a
                    href={NAVBAR.cta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMobile}
                    className="flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold tracking-wide transition-all duration-200"
                    style={{
                      background:
                        "linear-gradient(135deg, #800020 0%, #c8003a 100%)",
                      color: "#f5f0f2",
                      boxShadow: "0 4px 20px rgba(128,0,32,0.35)",
                    }}
                  >
                    <ShoppingBag className="h-4 w-4" />
                    {NAVBAR.cta.label}
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
