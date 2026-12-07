"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import {
  GraduationCap,
  Calendar,
  Award,
  Star,
  CheckCircle2,
  Globe,
  Brain,
  Users,
  MessageSquare,
  Zap,
  Sparkles,
  Clock,
  Handshake,
  Target,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Section } from "@/components/ui/section-wrapper";
import {
  education,
  certifications,
  languages,
  softSkills,
} from "@/data/portfolio";
import { formatDate, formatDateRange } from "@/lib/utils";

const softSkillIconMap: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  brain: Brain,
  users: Users,
  "message-square": MessageSquare,
  zap: Zap,
  sparkles: Sparkles,
  clock: Clock,
  handshake: Handshake,
  target: Target,
};

export function Education() {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [showAllCerts, setShowAllCerts] = React.useState(false);
  const visibleCerts = showAllCerts
    ? certifications
    : certifications.slice(0, 5);

  return (
    <Section
      id="education"
      indexNumber="05"
      eyebrow="Parcours Académique"
      title="Formation & Certifications"
      description="Diplômes et certifications obtenus pour consolider mes bases en développement web, programmation et cybersécurité."
    >
      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-5">
          <h3 className="font-display font-bold text-xl text-foreground flex items-center gap-3 mb-2">
            <span className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-primary" />
            </span>
            Diplômes
          </h3>

          {education.map((edu, index) => {
            const dateLabel = formatDateRange(edu.startDate, edu.endDate);
            return (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="bento-card-hover p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center">
                      <GraduationCap className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-lg sm:text-xl text-foreground">
                        {edu.diploma}
                      </h4>
                      <p className="text-sm text-muted mt-1">
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    {dateLabel && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-elevated border border-border text-xs font-mono text-muted">
                        <Calendar className="w-3.5 h-3.5 text-primary" />
                        {dateLabel}
                      </span>
                    )}
                    {edu.gpa && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-accent/10 border border-accent/25 text-xs font-semibold text-accent">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        Mention : {edu.gpa}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  {edu.description}
                </p>

                {edu.achievements && edu.achievements.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <ul className="space-y-2">
                      {edu.achievements.map((a, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-foreground/90"
                        >
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-display font-bold text-xl text-foreground flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-secondary/10 border border-secondary/25 flex items-center justify-center">
                <Award className="w-5 h-5 text-secondary" />
              </span>
              Certifications
            </h3>
            <span className="text-xs font-mono text-muted px-2.5 py-1 rounded-full border border-border bg-surface">
              {certifications.length} obtenues
            </span>
          </div>

          <div className="space-y-3">
            {visibleCerts.map((cert, index) => {
              const hasValidUrl =
                Boolean(cert.credentialUrl) && cert.credentialUrl !== "#";
              const formattedDate = formatDate(cert.date);

              const cardContent = (
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-secondary/10 border border-secondary/25 flex items-center justify-center">
                    <Award className="w-5 h-5 text-secondary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h5 className="font-semibold text-sm text-foreground leading-snug group-hover:text-primary transition-colors">
                        {cert.name}
                      </h5>
                      {hasValidUrl && (
                        <ExternalLink className="w-3.5 h-3.5 text-muted group-hover:text-primary shrink-0 mt-0.5 transition-colors" />
                      )}
                    </div>
                    <p className="text-xs text-muted mt-0.5">{cert.issuer}</p>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      {formattedDate && (
                        <span className="text-[11px] text-muted font-mono">
                          {formattedDate}
                        </span>
                      )}
                      {cert.credentialId && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface-elevated border border-border text-muted truncate max-w-[170px]">
                          ID: {cert.credentialId}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );

              return hasValidUrl ? (
                <motion.a
                  key={cert.id}
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: Math.min(0.05 + index * 0.03, 0.25) }}
                  className="group block bento-card-hover p-4"
                >
                  {cardContent}
                </motion.a>
              ) : (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: Math.min(0.05 + index * 0.03, 0.25) }}
                  className="group bento-card p-4"
                >
                  {cardContent}
                </motion.div>
              );
            })}
          </div>

          {certifications.length > 5 && (
            <button
              type="button"
              onClick={() => setShowAllCerts((prev) => !prev)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-surface hover:bg-surface-elevated hover:border-primary/40 text-xs sm:text-sm font-medium text-foreground transition-all"
            >
              {showAllCerts ? (
                <>
                  <ChevronUp className="w-4 h-4 text-primary" />
                  Afficher moins
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4 text-primary" />
                  Voir toutes les certifications ({certifications.length})
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </Section>
  );
}

export function Languages() {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div className="py-12">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-secondary/25 bg-secondary/10 text-secondary text-xs font-mono uppercase tracking-wider mb-3">
            <Globe className="w-3.5 h-3.5" />
            Communication
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-foreground">
            Langues
          </h2>
          <p className="mt-3 text-muted max-w-2xl text-sm sm:text-base">
            Maîtrise linguistique pour collaborer efficacement en contexte professionnel et technique.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {languages.map((lang, index) => (
            <motion.div
              key={lang.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.08 }}
              className="bento-card-hover p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-secondary/10 border border-secondary/25 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-secondary" />
                </div>
                <span className="px-3 py-1 rounded-full bg-surface-elevated border border-border text-xs font-medium text-foreground">
                  {lang.level}
                </span>
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mb-3">
                {lang.name}
              </h3>
              <div className="relative h-2 rounded-full bg-surface-elevated overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${lang.proficiency}%` } : {}}
                  transition={{
                    duration: 1,
                    delay: 0.2 + index * 0.1,
                    ease: [0.215, 0.61, 0.355, 1],
                  }}
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-primary to-secondary"
                />
              </div>
              <div className="mt-2 text-right text-xs text-muted font-mono">
                {lang.proficiency}%
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SoftSkills() {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div className="py-12">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/25 bg-primary/10 text-primary text-xs font-mono uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Savoir-être
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-foreground">
            Qualités Professionnelles
          </h2>
          <p className="mt-3 text-muted max-w-2xl text-sm sm:text-base">
            Les compétences humaines et organisationnelles qui accompagnent mon travail au quotidien.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {softSkills.map((skill, index) => {
            const Icon = softSkillIconMap[skill.icon] || Sparkles;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.06 + index * 0.05 }}
                className="bento-card-hover p-6"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-bold text-lg text-foreground mb-1.5">
                  {skill.name}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {skill.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
