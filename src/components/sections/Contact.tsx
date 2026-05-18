"use client";

import { useState, useTransition } from "react";
import { motion } from "framer-motion";
import { Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitContactForm } from "@/app/actions/contact";
import GlassCard from "@/components/ui/GlassCard";
import { CONTACT_INFO, CONTACT_SECTION } from "@/lib/constants";

export default function Contact() {
  const [isPending, startTransition] = useTransition();
  const [fields, setFields] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const result = await submitContactForm(formData);
      if (result.success) {
        toast.success(result.message, { duration: 5000 });
        setFields({ name: "", email: "", subject: "", message: "" });
      } else {
        toast.error(result.message, { duration: 5000 });
      }
    });
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 80% 60%, rgba(128,0,32,0.12) 0%, transparent 65%), radial-gradient(ellipse 40% 50% at 10% 30%, rgba(200,0,58,0.06) 0%, transparent 55%)",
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
            {CONTACT_SECTION.badge}
          </span>
          <h2
            className="font-display text-4xl font-light leading-tight md:text-5xl lg:text-6xl"
            style={{ color: "#f5f0f2" }}
          >
            Get{" "}
            <span className="font-semibold italic text-gradient-gold">In Touch</span>
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed" style={{ color: "#a08890" }}>
            {CONTACT_SECTION.subheading}
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Left: brand info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-8"
          >
            <div>
              <h3
                className="font-display text-3xl font-semibold leading-tight"
                style={{ color: "#f5f0f2" }}
              >
                {CONTACT_SECTION.leftHeading.line1}
                <br />
                <span className="italic text-gradient-gold">
                  {CONTACT_SECTION.leftHeading.highlight}
                </span>
              </h3>
              <p className="mt-4 text-base leading-relaxed" style={{ color: "#a08890" }}>
                {CONTACT_SECTION.leftDescription}
              </p>
            </div>

            {/* Contact details */}
            <div className="flex flex-col gap-4">
              {CONTACT_INFO.map((item) => {
                const Icon = item.icon;
                const inner = (
                  <div
                    className="flex items-center gap-4 rounded-xl p-4"
                    style={{
                      background: "rgba(128,0,32,0.06)",
                      border: "1px solid rgba(200,0,58,0.15)",
                    }}
                  >
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        background: "rgba(128,0,32,0.15)",
                        border: "1px solid rgba(200,0,58,0.25)",
                      }}
                    >
                      <Icon className="h-4 w-4" style={{ color: "#c8003a" }} />
                    </div>
                    <div className="flex flex-col">
                      <span
                        className="text-xs font-medium uppercase tracking-wider"
                        style={{ color: "#a08890" }}
                      >
                        {item.label}
                      </span>
                      <span className="text-sm font-medium" style={{ color: "#f5f0f2" }}>
                        {item.value}
                      </span>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className="block transition-opacity hover:opacity-80"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={item.label}>{inner}</div>
                );
              })}
            </div>

            {/* Response time */}
            <div
              className="rounded-xl p-4"
              style={{
                background: "rgba(212,168,67,0.06)",
                border: "1px solid rgba(212,168,67,0.2)",
              }}
            >
              <p className="text-sm" style={{ color: "#d4a843" }}>
                <span className="font-semibold">{CONTACT_SECTION.responseTime.boldText}</span>{" "}
                <span style={{ color: "#a08890" }}>{CONTACT_SECTION.responseTime.body}</span>
              </p>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <GlassCard className="p-8" glowOnHover={false}>
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="name"
                      className="text-xs font-medium uppercase tracking-wider"
                      style={{ color: "#a08890" }}
                    >
                      Full Name <span style={{ color: "#c8003a" }}>*</span>
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={fields.name}
                      onChange={handleChange}
                      placeholder="John Smith"
                      required
                      className="border-[rgba(200,0,58,0.2)] bg-[rgba(128,0,32,0.1)] text-[#f5f0f2] placeholder:text-[#a08890] focus-visible:ring-[rgba(200,0,58,0.4)] focus-visible:border-[rgba(200,0,58,0.4)]"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="email"
                      className="text-xs font-medium uppercase tracking-wider"
                      style={{ color: "#a08890" }}
                    >
                      Email Address <span style={{ color: "#c8003a" }}>*</span>
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={fields.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      required
                      className="border-[rgba(200,0,58,0.2)] bg-[rgba(128,0,32,0.1)] text-[#f5f0f2] placeholder:text-[#a08890] focus-visible:ring-[rgba(200,0,58,0.4)] focus-visible:border-[rgba(200,0,58,0.4)]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="subject"
                    className="text-xs font-medium uppercase tracking-wider"
                    style={{ color: "#a08890" }}
                  >
                    Subject <span style={{ color: "#c8003a" }}>*</span>
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    value={fields.subject}
                    onChange={handleChange}
                    placeholder="Product inquiry, warranty, etc."
                    required
                    className="border-[rgba(200,0,58,0.2)] bg-[rgba(128,0,32,0.1)] text-[#f5f0f2] placeholder:text-[#a08890] focus-visible:ring-[rgba(200,0,58,0.4)] focus-visible:border-[rgba(200,0,58,0.4)]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="message"
                    className="text-xs font-medium uppercase tracking-wider"
                    style={{ color: "#a08890" }}
                  >
                    Message <span style={{ color: "#c8003a" }}>*</span>
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={fields.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help..."
                    required
                    rows={5}
                    className="resize-none border-[rgba(200,0,58,0.2)] bg-[rgba(128,0,32,0.1)] text-[#f5f0f2] placeholder:text-[#a08890] focus-visible:ring-[rgba(200,0,58,0.4)] focus-visible:border-[rgba(200,0,58,0.4)]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isPending}
                  className="mt-1 flex items-center justify-center gap-2.5 rounded-xl py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60"
                  style={{
                    background: isPending
                      ? "rgba(128,0,32,0.4)"
                      : "linear-gradient(135deg, #800020 0%, #c8003a 100%)",
                    color: "#f5f0f2",
                    boxShadow: isPending ? "none" : "0 4px 20px rgba(128,0,32,0.35)",
                  }}
                  onMouseEnter={(e) => {
                    if (!isPending) {
                      const el = e.currentTarget as HTMLButtonElement;
                      el.style.boxShadow = "0 8px 32px rgba(200,0,58,0.5)";
                      el.style.transform = "translateY(-1px)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLButtonElement;
                    el.style.boxShadow = "0 4px 20px rgba(128,0,32,0.35)";
                    el.style.transform = "translateY(0)";
                  }}
                >
                  {isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
