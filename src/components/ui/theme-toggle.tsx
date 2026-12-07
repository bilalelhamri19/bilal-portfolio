"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Monitor } from "lucide-react";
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

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();

  const options = [
    { value: "light", icon: Sun, label: "Clair" },
    { value: "dark", icon: Moon, label: "Sombre" },
    { value: "system", icon: Monitor, label: "Système" },
  ];

  return (
    <div className="flex items-center gap-1 p-1 rounded-xl border border-border bg-surface">
      {options.map(({ value, icon: Icon, label }) => {
        const isActive = mounted && theme === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            className={cn(
              "relative px-3 py-2 rounded-lg flex items-center gap-2 transition-all duration-200",
              isActive
                ? "text-foreground"
                : "text-muted hover:text-foreground hover:bg-surface-elevated"
            )}
            aria-label={`Thème ${label}`}
          >
            {isActive && (
              <motion.div
                layoutId="activeTheme"
                className="absolute inset-0 rounded-lg bg-primary/15 border border-primary/30"
                transition={{
                  type: "spring",
                  stiffness: 500,
                  damping: 30,
                }}
              />
            )}
            <Icon className="w-4 h-4 relative z-10" />
            <span className="text-xs font-medium relative z-10 hidden sm:inline">
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
