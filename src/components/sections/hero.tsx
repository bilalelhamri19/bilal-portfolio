"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  Download,
  FolderKanban,
  Mail,
  MapPin,
  Terminal,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { personalInfo, socialLinks, projects, certifications } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/providers/smooth-scroll";

const HeroParticles = dynamic(
  () => import("@/components/ui/hero-particles"),
  { ssr: false, loading: () => null }
);

const ROLES = [
  personalInfo.title,
  "Développeur Web PHP & JavaScript",
  "Technicien Spécialisé Full-Stack",
];

function TypewriterRole() {
  const [roleIndex, setRoleIndex] = React.useState(0);
  const [displayText, setDisplayText] = React.useState("");
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    const currentRole = ROLES[roleIndex];

    if (!isDeleting && displayText === currentRole) {
      const pauseTimer = setTimeout(() => setIsDeleting(true), 1800);
      return () => clearTimeout(pauseTimer);
    }

    const timer = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayText(currentRole.substring(0, displayText.length + 1));
        } else if (displayText.length > 0) {
          setDisplayText(currentRole.substring(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % ROLES.length);
        }
      },
      isDeleting ? 35 : 70
    );

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <div className="inline-flex items-center gap-2 min-h-[2.25rem] sm:min-h-[2.75rem]">
      <span className="gradient-text font-display font-bold text-xl sm:text-2xl md:text-3xl tracking-tight">
        {displayText}
      </span>
      <span className="w-0.5 h-6 sm:h-8 bg-primary animate-pulse rounded-full" />
    </div>
  );
}

export default function Hero() {
  const { scrollTo } = useSmoothScroll();

  const scrollToSection = (id: string) => {
    scrollTo(id, { offset: -20 });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <HeroParticles />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-primary/25 bg-primary/10 text-primary text-xs sm:text-sm font-medium mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              <span>Disponible pour de nouvelles opportunités</span>
              <span className="hidden sm:inline text-primary/40">·</span>
              <span className="hidden sm:inline-flex items-center gap-1 text-muted font-mono text-xs">
                <MapPin className="w-3 h-3 text-primary" />
                {personalInfo.location}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-mono text-sm sm:text-base text-muted mb-3"
            >
              Bonjour, je suis
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="font-display font-bold text-4xl xs:text-5xl sm:text-6xl lg:text-7xl tracking-tight text-foreground leading-[1.05] mb-4"
            >
              {personalInfo.name}
              <span className="text-primary">.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mb-6"
            >
              <TypewriterRole />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="max-w-2xl text-base sm:text-lg text-muted leading-relaxed mb-8 text-balance"
            >
              {personalInfo.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8"
            >
              <button
                type="button"
                onClick={() => scrollToSection("#projects")}
                className="btn-primary justify-center"
              >
                <FolderKanban className="w-4 h-4" />
                Voir les projets
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="/cv.pdf"
                download={`${personalInfo.name}-CV.pdf`}
                className="btn-secondary justify-center"
              >
                <Download className="w-4 h-4" />
                Télécharger le CV
              </a>

              <button
                type="button"
                onClick={() => scrollToSection("#contact")}
                className="btn-outline justify-center"
              >
                <Mail className="w-4 h-4" />
                Me contacter
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              {socialLinks.map((social) => {
                const Icon = social.icon;
                const isExternal = social.url.startsWith("http");
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-border bg-surface/80 hover:bg-surface-elevated hover:border-primary/40 text-xs sm:text-sm font-medium text-muted hover:text-foreground transition-all"
                    aria-label={social.name}
                  >
                    <Icon className="w-4 h-4 text-primary" />
                    <span>{social.name}</span>
                  </a>
                );
              })}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.24 }}
            className="lg:col-span-5"
          >
            <div className="bento-card overflow-hidden shadow-2xl shadow-primary/5">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-elevated/60">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-muted">
                  <Terminal className="w-3.5 h-3.5 text-primary" />
                  <span>bilal@larache:~/portfolio</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-primary/15 text-primary">
                  v2.0
                </span>
              </div>

              <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm space-y-4">
                <div>
                  <div className="text-muted mb-1">
                    <span className="text-primary">$</span> cat profile.json
                  </div>
                  <div className="rounded-xl bg-background/70 border border-border p-4 space-y-1.5 text-xs leading-relaxed">
                    <div>
                      <span className="text-secondary">&quot;nom&quot;</span>:{" "}
                      <span className="text-foreground">&quot;{personalInfo.name}&quot;</span>,
                    </div>
                    <div>
                      <span className="text-secondary">&quot;spécialité&quot;</span>:{" "}
                      <span className="text-foreground">&quot;Développement Web Full-Stack&quot;</span>,
                    </div>
                    <div>
                      <span className="text-secondary">&quot;formation&quot;</span>:{" "}
                      <span className="text-foreground">&quot;ISTA Larache (2024–2026)&quot;</span>,
                    </div>
                    <div>
                      <span className="text-secondary">&quot;stack&quot;</span>: [
                      <span className="text-primary">&quot;PHP&quot;</span>,{" "}
                      <span className="text-primary">&quot;JavaScript&quot;</span>,{" "}
                      <span className="text-primary">&quot;MySQL&quot;</span>,{" "}
                      <span className="text-primary">&quot;Node.js&quot;</span>],
                    </div>
                    <div>
                      <span className="text-secondary">&quot;disponibilité&quot;</span>:{" "}
                      <span className="text-primary font-semibold">true</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5 pt-1">
                  <div className="rounded-xl border border-border bg-background/60 p-3 text-center">
                    <div className="font-display font-bold text-xl text-foreground">
                      {projects.length}
                    </div>
                    <div className="text-[11px] text-muted mt-0.5">Projets</div>
                  </div>
                  <div className="rounded-xl border border-border bg-background/60 p-3 text-center">
                    <div className="font-display font-bold text-xl text-foreground">
                      {certifications.length}
                    </div>
                    <div className="text-[11px] text-muted mt-0.5">Certifs</div>
                  </div>
                  <div className="rounded-xl border border-border bg-background/60 p-3 text-center">
                    <div className="font-display font-bold text-xl text-primary flex items-center justify-center gap-1">
                      <Sparkles className="w-4 h-4" />
                      Bac+2
                    </div>
                    <div className="text-[11px] text-muted mt-0.5">Diplôme</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
