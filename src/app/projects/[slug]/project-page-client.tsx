"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Github,
  ExternalLink,
  Calendar,
  User,
  Target,
  CheckCircle2,
  Layers,
  Sparkles,
  LayoutGrid,
} from "lucide-react";
import { cn, formatDateRange } from "@/lib/utils";
import { projects, type ProjectItem } from "@/data/portfolio";

export function ProjectPageClient({ project }: { project: ProjectItem }) {
  const dateLabel = formatDateRange(project.startDate, project.endDate);
  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1];
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0];
  const isCompactSquare =
    project.imageType === "logo" || project.imageType === "square";
  const isLogo = project.imageType === "logo";

  return (
    <div className="min-h-screen pt-24 pb-16 sm:pt-28 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.nav
          aria-label="Fil d'Ariane"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-8 flex flex-wrap items-center gap-2 text-sm"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-border bg-surface hover:bg-surface-elevated hover:border-primary/40 text-muted hover:text-foreground transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Accueil
          </Link>
          <span className="text-muted/50">/</span>
          <Link
            href="/#projects"
            className="px-2 py-1 rounded-lg text-muted hover:text-foreground transition-colors"
          >
            Projets
          </Link>
          <span className="text-muted/50">/</span>
          <span className="text-foreground font-medium truncate">
            {project.title}
          </span>
        </motion.nav>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bento-card overflow-hidden mb-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-5">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/25 bg-primary/10 text-primary text-xs font-mono uppercase tracking-wider">
                    <span className="font-bold">0{project.id}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <span>{project.category}</span>
                  </span>

                  {dateLabel && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-surface-elevated text-xs font-mono text-muted">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      {dateLabel}
                    </span>
                  )}
                </div>

                <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground tracking-tight leading-[1.1] mb-4">
                  {project.title}
                  <span className="text-primary">.</span>
                </h1>

                <p className="text-base sm:text-lg text-muted leading-relaxed mb-6">
                  {project.overview}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-sm text-muted mb-8">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-elevated border border-border text-foreground/90">
                    <User className="w-4 h-4 text-primary" />
                    {project.role}
                  </span>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-elevated border border-border text-foreground/90">
                    <Layers className="w-4 h-4 text-secondary" />
                    {project.technologies.length} technologies
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Voir la démo
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={project.liveUrl ? "btn-secondary" : "btn-primary"}
                  >
                    <Github className="w-4 h-4" />
                    Voir sur GitHub
                  </a>
                )}
                <Link href="/#projects" className="btn-secondary">
                  <LayoutGrid className="w-4 h-4" />
                  Tous les projets
                </Link>
              </div>
            </div>

            <div
              className={cn(
                "lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] border-t lg:border-t-0 lg:border-l border-border overflow-hidden flex items-center justify-center",
                isCompactSquare
                  ? "bg-gradient-to-br from-primary/10 via-surface-elevated to-secondary/10 p-8 sm:p-10"
                  : "bg-surface-elevated p-4 sm:p-6"
              )}
            >
              <div className="absolute inset-0 bg-grid-pattern bg-[size:32px_32px] opacity-30 pointer-events-none" />
              {isCompactSquare ? (
                <div
                  className={cn(
                    "relative z-10 w-full max-w-[260px] aspect-square rounded-2xl overflow-hidden shadow-xl flex items-center justify-center",
                    isLogo
                      ? "bg-white p-6 border border-black/5"
                      : "bg-surface border border-border"
                  )}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 260px, 260px"
                    className={isLogo ? "object-contain p-5" : "object-cover"}
                  />
                </div>
              ) : (
                <div className="relative z-10 w-full aspect-[4/3] rounded-xl overflow-hidden border border-border shadow-xl bg-background">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover object-top"
                  />
                </div>
              )}
            </div>
          </div>
        </motion.section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="bento-card p-6 sm:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-foreground">
                  Présentation du projet
                </h2>
              </div>
              <p className="text-muted leading-relaxed text-sm sm:text-base">
                {project.overview}
              </p>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="bento-card p-6 sm:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-secondary/10 border border-secondary/25 flex items-center justify-center">
                  <Target className="w-5 h-5 text-secondary" />
                </div>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-foreground">
                  Objectifs
                </h2>
              </div>
              <p className="text-muted leading-relaxed text-sm sm:text-base">
                {project.objectives}
              </p>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="bento-card p-6 sm:p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-accent" />
                </div>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-foreground">
                  Fonctionnalités clés
                </h2>
              </div>
              <ul className="space-y-3">
                {project.features.map((feature, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + i * 0.06 }}
                    className="flex items-start gap-3.5 p-4 rounded-xl border border-border bg-surface-elevated/50 hover:border-primary/35 transition-colors"
                  >
                    <div className="w-7 h-7 shrink-0 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                      {feature}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.section>
          </div>

          <aside className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="bento-card p-6 sm:p-7 sticky top-24"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center">
                  <Layers className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-bold text-lg text-foreground">
                  Stack technique
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 mb-7">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg bg-surface-elevated border border-border text-xs font-mono font-medium text-foreground/90 hover:border-primary/40 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="space-y-3 pt-5 border-t border-border">
                <h4 className="text-[11px] font-mono uppercase tracking-wider text-muted font-semibold">
                  Détails du projet
                </h4>

                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between gap-2 py-1.5">
                    <span className="text-muted">Catégorie</span>
                    <span className="font-medium text-foreground text-right">
                      {project.category}
                    </span>
                  </div>
                  {dateLabel && (
                    <div className="flex items-center justify-between gap-2 py-1.5">
                      <span className="text-muted">Période</span>
                      <span className="font-mono text-xs font-medium text-foreground text-right">
                        {dateLabel}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2 py-1.5">
                    <span className="text-muted">Rôle</span>
                    <span className="font-medium text-foreground text-right">
                      {project.role}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 py-1.5">
                    <span className="text-muted">Fonctionnalités</span>
                    <span className="font-mono text-xs font-medium text-foreground">
                      {project.features.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 py-1.5">
                    <span className="text-muted">Technologies</span>
                    <span className="font-mono text-xs font-medium text-foreground">
                      {project.technologies.length}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-border space-y-2.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Démo en ligne
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full"
                  >
                    <Github className="w-4 h-4" />
                    Code source
                  </a>
                )}
                <Link href="/#contact" className="btn-outline w-full">
                  Discuter d&apos;un projet
                </Link>
              </div>
            </motion.div>
          </aside>
        </div>

        <nav
          aria-label="Navigation entre projets"
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="bento-card-hover p-5 flex items-center justify-between gap-4 group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 shrink-0 rounded-xl border border-border bg-surface-elevated flex items-center justify-center text-muted group-hover:text-primary group-hover:border-primary/40 transition-colors">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-mono uppercase tracking-wider text-muted">
                  Projet précédent
                </div>
                <div className="font-display font-bold text-base text-foreground group-hover:text-primary transition-colors truncate">
                  {prevProject.title}
                </div>
              </div>
            </div>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="bento-card-hover p-5 flex items-center justify-between gap-4 text-right group"
          >
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-mono uppercase tracking-wider text-muted">
                Projet suivant
              </div>
              <div className="font-display font-bold text-base text-foreground group-hover:text-primary transition-colors truncate">
                {nextProject.title}
              </div>
            </div>
            <div className="w-10 h-10 shrink-0 rounded-xl border border-border bg-surface-elevated flex items-center justify-center text-muted group-hover:text-primary group-hover:border-primary/40 transition-colors">
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>
        </nav>
      </div>
    </div>
  );
}
