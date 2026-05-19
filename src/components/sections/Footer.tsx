"use client";

import { motion } from "framer-motion";
import { ShoppingBag, ExternalLink } from "lucide-react";
import Link from "next/link";
import {
  SITE,
  FOOTER_NAV,
  SOCIAL_LINKS,
  type SocialLink,
} from "@/lib/constants";

// ── Inline SVG social icons ───────────────────────────────────────────────────
// These branded icons are not in lucide-react ≥ 1.0, so we define them locally.
// To swap an icon: update the SVG path here and the key in SOCIAL_LINKS in constants.ts.

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
    </svg>
  );
}

const socialIconMap: Record<
  SocialLink["key"],
  React.ComponentType<{ className?: string }>
> = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
};

// ── Footer component ─────────────────────────────────────────────────────────

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: "#050003" }}
    >
      {/* Top maroon border glow */}
      <div
        className="absolute left-0 top-0 h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(200,0,58,0.6) 30%, rgba(212,168,67,0.4) 50%, rgba(200,0,58,0.6) 70%, transparent 100%)",
          boxShadow: "0 0 20px rgba(200,0,58,0.3)",
        }}
      />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(128,0,32,0.12) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        {/* Main grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4"
        >
          {/* Brand column */}
          <div className="flex flex-col gap-5 lg:col-span-1">
            <div className="flex flex-col gap-1">
              <span
                className="font-display text-2xl font-semibold tracking-wider"
                style={{ color: "#f5f0f2" }}
              >
                {SITE.name}
              </span>
              <span
                className="text-xs font-medium tracking-widest uppercase"
                style={{ color: "#d4a843" }}
              >
                {SITE.tagline}
              </span>
            </div>

            <p
              className="max-w-xs text-sm leading-relaxed"
              style={{ color: "#a08890" }}
            >
              Premium projectors and massage guns trusted by thousands of Amazon
              customers who demand the best.
            </p>

            {/* Social icons */}
            <div className="flex gap-3 pt-1">
              {SOCIAL_LINKS.map((social) => {
                const Icon = socialIconMap[social.key];
                return (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-200"
                    style={{
                      background: "rgba(128,0,32,0.12)",
                      border: "1px solid rgba(200,0,58,0.2)",
                      color: "#a08890",
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLAnchorElement;
                      el.style.background = "rgba(128,0,32,0.25)";
                      el.style.borderColor = "rgba(200,0,58,0.4)";
                      el.style.color = "#f5f0f2";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLAnchorElement;
                      el.style.background = "rgba(128,0,32,0.12)";
                      el.style.borderColor = "rgba(200,0,58,0.2)";
                      el.style.color = "#a08890";
                    }}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>

            {/* Amazon CTA */}
            <a
              href={SITE.amazonStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300"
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
              <ShoppingBag className="h-4 w-4" />
              Shop on Amazon
            </a>
          </div>

          {/* Quick Links */}
          <FooterColumn title="Quick Links" links={FOOTER_NAV.quickLinks} />

          {/* Products */}
          <FooterColumn title="Products" links={FOOTER_NAV.products} />

          {/* Support */}
          <FooterColumn title="Support" links={FOOTER_NAV.support} />
        </motion.div>

        {/* Bottom bar */}
        <div
          className="flex flex-col items-center justify-between gap-3 border-t py-6 sm:flex-row"
          style={{ borderColor: "rgba(200,0,58,0.15)" }}
        >
          <p className="text-xs" style={{ color: "#a08890" }}>
            {SITE.copyright}
          </p>
          <p className="text-xs" style={{ color: "#a08890" }}>
            {SITE.bottomTagline}
          </p>
        </div>
      </div>
    </footer>
  );
}

// ── Reusable footer nav column ────────────────────────────────────────────────

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ label: string; href: string; external?: boolean }>;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h4
        className="text-xs font-semibold uppercase tracking-widest"
        style={{ color: "#d4a843" }}
      >
        {title}
      </h4>
      <ul className="flex flex-col gap-3">
        {links.map((link) =>
          link.external ? (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm transition-colors duration-200"
                style={{ color: "#a08890" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "#f5f0f2";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "#a08890";
                }}
              >
                {link.label}
                <ExternalLink className="h-3 w-3" />
              </a>
            </li>
          ) : link.href.startsWith("/#") ? (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm transition-colors duration-200"
                style={{ color: "#a08890" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "#f5f0f2";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "#a08890";
                }}
              >
                {link.label}
              </a>
            </li>
          ) : (
            <li key={link.label}>
              <Link
                href={link.href}
                onClick={
                  link.href === "/"
                    ? () => window.scrollTo({ top: 0, behavior: "smooth" })
                    : undefined
                }
                className="text-sm transition-colors duration-200"
                style={{ color: "#a08890" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "#f5f0f2";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "#a08890";
                }}
              >
                {link.label}
              </Link>
            </li>
          ),
        )}
      </ul>
    </div>
  );
}
