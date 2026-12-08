"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useMounted } from "@/hooks/use-mobile";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const mounted = useMounted();

  const toggleTheme = () => {
    const current = resolvedTheme || theme || "dark";
    setTheme(current === "dark" ? "light" : "dark");
  };

  const Icon = !mounted ? Moon : resolvedTheme === "dark" ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn(
        "relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 border border-border bg-surface hover:bg-surface-elevated hover:border-primary/40 text-foreground",
        className
      )}
      aria-label="Changer le thème"
      title={
        mounted
          ? resolvedTheme === "dark"
            ? "Passer en mode clair"
            : "Passer en mode sombre"
          : "Changer le thème"
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={mounted ? resolvedTheme || "dark" : "dark"}
          initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.18 }}
        >
          <Icon className="w-4 h-4" />
        </motion.div>
      </AnimatePresence>
    </button>
  );
}
