import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glowOnHover?: boolean;
}

export default function GlassCard({
  children,
  className,
  glowOnHover = true,
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass-card relative overflow-hidden",
        glowOnHover && "maroon-glow-hover",
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          background:
            "linear-gradient(135deg, rgba(200,0,58,0.06) 0%, transparent 60%)",
        }}
      />
      {children}
    </div>
  );
}
