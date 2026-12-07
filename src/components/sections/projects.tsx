"use client";

import * as React from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Github,
  ExternalLink,
  ArrowUpRight,
  Calendar,
  User,
} from "lucide-react";
import { Section } from "@/components/ui/section-wrapper";
import { projects } from "@/data/portfolio";
import { cn, formatDateRange } from "@/lib/utils";

const ALL_FILTER = "Tous";

export default function Projects() {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeTech, setActiveTech] = React.useState(ALL_FILTER);

  const techFilters = React.useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) =>
      p.technologies.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1))
    );
    const popular = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([tech]) => tech);
    return [ALL_FILTER, ...popular];
  }, []);

  const filteredProjects = React.useMemo(() => {
    if (activeTech === ALL_FILTER) return projects;
    return projects.filter((p) => p.technologies.includes(activeTech));
  }, [activeTech]);

  return (
    <Section
      id="projects"
      indexNumber="03"
      eyebrow="Réalisations"
      title="Projets"
      description="Une sélection d'applications web conçues et développées pour mettre en pratique mes compétences Full-Stack."
    >
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {techFilters.map((tech) => {
          const isActive = activeTech === tech;
          return (
            <button
              key={tech}
              type="button"
              onClick={() => setActiveTech(tech)}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all border",
                isActive
                  ? "bg-primary text-white border-primary shadow-sm shadow-primary/30"
                  : "bg-surface border-border text-muted hover:text-foreground hover:border-primary/40"
              )}
            >
              {tech}
            </button>
          );
        })}
      </div>

      <div
        ref={ref}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => {
            const dateLabel = formatDateRange(
              project.startDate,
              project.endDate
            );
            const isCompactSquare =
              project.imageType === "logo" || project.imageType === "square";
            const isLogo = project.imageType === "logo";

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
                className="group bento-card-hover flex flex-col overflow-hidden"
              >
                <div
                  className={cn(
                    "relative aspect-[16/10] overflow-hidden border-b border-border",
                    isCompactSquare
                      ? "bg-gradient-to-br from-primary/10 via-surface-elevated to-secondary/10 flex items-center justify-center p-5"
                      : "bg-surface-elevated"
                  )}
                >
                  {isCompactSquare ? (
                    <>
                      <div className="absolute inset-0 bg-grid-pattern bg-[size:28px_28px] opacity-30 pointer-events-none" />
                      <div
                        className={cn(
                          "relative z-10 h-full aspect-square max-h-[155px] rounded-2xl overflow-hidden shadow-lg transition-transform duration-500 group-hover:scale-105",
                          isLogo
                            ? "bg-white p-4 border border-black/5"
                            : "bg-surface border border-border"
                        )}
                      >
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="160px"
                          priority={index < 3}
                          className={
                            isLogo ? "object-contain p-3" : "object-cover"
                          }
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 420px"
                        priority={index < 3}
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-45 group-hover:opacity-65 transition-opacity pointer-events-none" />
                    </>
                  )}

                  <div className="absolute top-3 left-3 z-20">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-background/85 backdrop-blur-md border border-border text-[11px] font-mono text-foreground">
                      {project.category}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3 z-20 flex gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-xl bg-background/85 backdrop-blur-md border border-border flex items-center justify-center text-foreground hover:text-primary transition-colors"
                        aria-label={`Code source de ${project.title}`}
                        title={`Code source de ${project.title}`}
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center hover:brightness-110 transition-all"
                        aria-label={`Démo en ligne de ${project.title}`}
                        title={`Démo en ligne de ${project.title}`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                  {dateLabel && (
                    <div className="absolute bottom-3 left-3 z-20">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-background/85 backdrop-blur-md border border-border text-[11px] font-mono text-foreground">
                        <Calendar className="w-3 h-3 text-primary" />
                        {dateLabel}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-display font-bold text-xl text-foreground group-hover:text-primary transition-colors">
                      <Link href={`/projects/${project.slug}`}>
                        {project.title}
                      </Link>
                    </h3>
                    <span className="font-mono text-xs text-muted shrink-0">
                      0{project.id}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-muted mb-3">
                    <User className="w-3.5 h-3.5 text-primary" />
                    <span>{project.role}</span>
                  </div>

                  <p className="text-sm text-muted leading-relaxed mb-5 line-clamp-2 flex-1">
                    {project.overview}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-surface-elevated border border-border text-[11px] font-mono text-foreground/85"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="px-2.5 py-1 rounded-lg bg-surface-elevated border border-border text-[11px] font-mono text-muted">
                        +{project.technologies.length - 5}
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/projects/${project.slug}`}
                    className="group/btn inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-surface-elevated border border-border text-sm font-medium text-foreground hover:bg-primary hover:border-primary hover:text-white transition-all"
                  >
                    <span>Voir les détails</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>
    </Section>
  );
}
