"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLDivElement> {
  id: string;
  title: string;
  eyebrow?: string;
  description?: string;
  indexNumber?: string;
  align?: "left" | "center";
  children: React.ReactNode;
  className?: string;
}

export function Section({
  id,
  title,
  eyebrow,
  description,
  indexNumber,
  align = "left",
  children,
  className,
  ...props
}: SectionProps) {
  const headerRef = React.useRef<HTMLDivElement>(null);
  const inView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-24 py-16 sm:py-24 lg:py-28",
        className
      )}
      {...props}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={headerRef}
          className={cn(
            "mb-10 sm:mb-14 max-w-3xl",
            align === "center" ? "mx-auto text-center" : "text-left"
          )}
        >
          {eyebrow && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4 }}
              className={cn(
                "inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/25 bg-primary/10 text-primary text-xs font-mono uppercase tracking-wider mb-4",
                align === "center" && "mx-auto"
              )}
            >
              {indexNumber && (
                <span className="font-bold opacity-80">{indexNumber}</span>
              )}
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              <span>{eyebrow}</span>
            </motion.div>
          )}
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-foreground"
          >
            {title}
          </motion.h2>
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-4 text-base sm:text-lg text-muted leading-relaxed"
            >
              {description}
            </motion.p>
          )}
        </div>

        {children}
      </div>
    </section>
  );
}

interface SectionCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glass?: boolean;
}

export function SectionCard({
  children,
  className,
  glass = true,
  ...props
}: SectionCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border p-6 sm:p-8 transition-all duration-300",
        glass
          ? "bg-surface/85 backdrop-blur-xl hover:border-primary/35 hover:shadow-[0_16px_40px_-18px_rgb(var(--primary-color)/0.25)]"
          : "bg-surface",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
