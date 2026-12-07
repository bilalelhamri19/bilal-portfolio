"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
  AnimatePresence,
} from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { navLinks, personalInfo } from "@/data/portfolio";
import CommandPalette from "@/components/ui/command-palette";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [open, setOpen] = React.useState(false);
  const [activeHref, setActiveHref] = React.useState<string>("#home");
  const pathname = usePathname();
  const router = useRouter();
  const { scrollYProgress } = useScroll();

  const blurPx = useTransform(scrollYProgress, [0, 0.08], [10, 18]);
  const backdropBlur = useMotionTemplate`blur(${blurPx}px)`;
  const bgOpacity = useTransform(scrollYProgress, [0, 0.08], [0.75, 0.92]);

  React.useEffect(() => {
    if (pathname.startsWith("/projects")) {
      setActiveHref("#projects");
      return;
    }

    if (pathname !== "/") {
      setActiveHref("");
      return;
    }

    const sectionIds = navLinks
      .map((l) => l.href)
      .filter((href) => href.startsWith("#"));

    const updateActiveSection = () => {
      const scrollY = window.scrollY + 140;
      let current = sectionIds[0] || "#home";

      for (const href of sectionIds) {
        const el = document.querySelector(href);
        if (el instanceof HTMLElement && el.offsetTop <= scrollY) {
          current = href;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = sectionIds[sectionIds.length - 1] || current;
      }

      setActiveHref(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, [pathname]);

  React.useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleNavClick = (href: string) => {
    setOpen(false);
    if (pathname === "/") {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      router.push(`/${href}`);
    }
  };

  return (
    <>
      <motion.header
        style={{
          backdropFilter: backdropBlur,
          WebkitBackdropFilter: backdropBlur,
        }}
        className="fixed top-0 inset-x-0 z-50 w-full py-3"
      >
        <motion.div
          className="absolute inset-0 bg-background/90 border-b border-border/80"
          style={{ opacity: bgOpacity }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/"
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  handleNavClick("#home");
                }
              }}
              className="flex items-center gap-2.5 group shrink-0"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-sm font-mono font-bold text-white shadow-md shadow-primary/20"
              >
                BE
              </motion.div>
              <span className="font-display font-bold text-base sm:text-lg tracking-tight text-foreground hidden sm:block">
                {personalInfo.name}
                <span className="text-primary">.</span>
              </span>
            </Link>

            <nav
              aria-label="Navigation principale"
              className="hidden lg:flex items-center gap-1 rounded-full border border-border bg-surface/75 px-1.5 py-1"
            >
              {navLinks.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <button
                    key={link.name}
                    type="button"
                    onClick={() => handleNavClick(link.href)}
                    className={cn(
                      "relative px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors",
                      isActive
                        ? "text-foreground"
                        : "text-muted hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-surface-elevated border border-primary/25 shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <CommandPalette />

              <ThemeToggle />

              <a
                href="/cv.pdf"
                download={`${personalInfo.name}-CV.pdf`}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-sm font-semibold transition-all duration-200 hover:brightness-110 hover:shadow-[0_6px_20px_-6px_rgb(var(--primary-color)/0.6)]"
              >
                <Download className="w-4 h-4" />
                <span className="hidden md:inline">CV</span>
              </a>

              <button
                type="button"
                onClick={() => setOpen(true)}
                className="lg:hidden relative w-10 h-10 rounded-xl flex items-center justify-center border border-border bg-surface hover:bg-surface-elevated text-foreground transition-all"
                aria-label="Ouvrir le menu"
                aria-expanded={open}
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden pointer-events-none">
          <motion.div
            className="h-full bg-gradient-to-r from-primary via-secondary to-primary origin-left"
            style={{ scaleX: scrollYProgress }}
          />
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setOpen(false)}
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Menu de navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-[70] w-[85%] max-w-sm bg-background border-l border-border shadow-2xl lg:hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-sm font-mono font-bold text-white">
                    BE
                  </div>
                  <span className="font-display font-bold text-lg text-foreground">
                    {personalInfo.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="w-10 h-10 rounded-xl flex items-center justify-center border border-border bg-surface hover:bg-surface-elevated text-foreground transition-all"
                  aria-label="Fermer le menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto p-4">
                <div className="space-y-1.5">
                  {navLinks.map((link, index) => {
                    const isActive = activeHref === link.href;
                    return (
                      <button
                        key={link.name}
                        type="button"
                        onClick={() => handleNavClick(link.href)}
                        className={cn(
                          "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors group",
                          isActive
                            ? "bg-primary/10 border border-primary/25 text-foreground"
                            : "text-foreground hover:bg-surface-elevated border border-transparent"
                        )}
                      >
                        <div
                          className={cn(
                            "flex h-8 w-8 items-center justify-center rounded-lg transition-colors shrink-0",
                            isActive
                              ? "bg-primary text-white"
                              : "bg-primary/10 text-primary group-hover:bg-primary/20"
                          )}
                        >
                          <span className="font-mono text-xs font-bold">
                            0{index + 1}
                          </span>
                        </div>
                        <span className="font-medium">{link.name}</span>
                      </button>
                    );
                  })}
                </div>
              </nav>

              <div className="p-4 border-t border-border">
                <a
                  href="/cv.pdf"
                  download={`${personalInfo.name}-CV.pdf`}
                  onClick={() => setOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary text-white font-semibold hover:brightness-110 transition-all"
                >
                  <Download className="w-4 h-4" />
                  Télécharger le CV
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
