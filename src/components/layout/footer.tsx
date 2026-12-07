"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUp, Mail, Phone, MapPin, Code2 } from "lucide-react";
import { personalInfo, navLinks, socialLinks } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export default function Footer() {
  const pathname = usePathname();
  const router = useRouter();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavClick = (href: string) => {
    if (pathname === "/") {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      router.push(`/${href}`);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-surface/40 mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <div className="lg:col-span-2">
            <Link
              href="/"
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  scrollToTop();
                }
              }}
              className="inline-flex items-center gap-3 group"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-sm font-mono font-bold text-white shadow-md shadow-primary/20">
                BE
              </div>
              <div>
                <div className="font-display font-bold text-lg tracking-tight text-foreground">
                  {personalInfo.name}
                </div>
                <div className="text-xs text-muted">{personalInfo.title}</div>
              </div>
            </Link>

            <p className="mt-5 text-sm text-muted leading-relaxed max-w-md">
              {personalInfo.summary}
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                const isExternal = social.url.startsWith("http");
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface transition-all",
                      "hover:bg-surface-elevated hover:border-primary/40 hover:text-primary text-muted"
                    )}
                    aria-label={social.name}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-mono font-semibold text-foreground text-xs uppercase tracking-wider">
              Navigation
            </h3>
            <ul className="mt-5 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.href)}
                    className="group inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-border group-hover:bg-primary transition-colors" />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono font-semibold text-foreground text-xs uppercase tracking-wider">
              Coordonnées
            </h3>
            <ul className="mt-5 space-y-3.5">
              <li>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="group flex items-start gap-3 text-sm text-muted hover:text-foreground transition-colors"
                >
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                  <span className="break-all">{personalInfo.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="group flex items-start gap-3 text-sm text-muted hover:text-foreground transition-colors"
                >
                  <Phone className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                  <span>{personalInfo.phone}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-muted">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                <span>{personalInfo.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-muted flex items-center gap-2">
            &copy; {currentYear} {personalInfo.name}. Conçu avec
            <Code2 className="w-4 h-4 text-primary" />
            Next.js &amp; Tailwind CSS.
          </p>

          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-surface hover:bg-surface-elevated hover:border-primary/40 text-xs font-medium text-foreground transition-all"
          >
            <span>Haut de page</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
