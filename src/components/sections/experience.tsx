"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { Section } from "@/components/ui/section-wrapper";
import { experiences } from "@/data/portfolio";
import { formatDateRange, cn } from "@/lib/utils";

export default function Experience() {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <Section
      id="experience"
      indexNumber="02"
      eyebrow="Parcours Professionnel"
      title="Expériences"
      description="Mes stages et expériences sur le terrain qui ont forgé ma rigueur technique et mon sens du travail en équipe."
    >
      <div ref={ref} className="relative">
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-border sm:-translate-x-1/2" />

        <div className="space-y-10 sm:space-y-14">
          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0;
            const dateLabel = formatDateRange(exp.startDate, exp.endDate);

            return (
              <div
                key={exp.id}
                className={cn(
                  "relative flex items-start",
                  isLeft ? "sm:justify-start" : "sm:justify-end"
                )}
              >
                <div className="flex absolute left-4 sm:left-1/2 -translate-x-1/2 items-center justify-center z-10 top-6">
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={inView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ delay: 0.15 + index * 0.1, type: "spring" }}
                    className="w-3.5 h-3.5 rounded-full bg-primary ring-4 ring-background shadow-[0_0_16px_rgb(var(--primary-color)/0.6)]"
                  />
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.55, delay: 0.1 + index * 0.1 }}
                  className={cn(
                    "w-full pl-11 sm:pl-0 sm:w-[calc(50%-2rem)]"
                  )}
                >
                  <div className="bento-card-hover p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-2.5">
                          <Briefcase className="w-3.5 h-3.5" />
                          {exp.role}
                        </span>
                        <h3 className="font-display font-bold text-xl text-foreground">
                          {exp.company}
                        </h3>
                      </div>

                      {dateLabel && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-elevated border border-border text-xs font-mono text-muted shrink-0">
                          <Calendar className="w-3.5 h-3.5 text-primary" />
                          {dateLabel}
                        </span>
                      )}
                    </div>

                    <p className="text-sm sm:text-base text-muted leading-relaxed">
                      {exp.description}
                    </p>

                    {exp.achievements.length > 0 && (
                      <div className="mt-5 pt-5 border-t border-border">
                        <h4 className="text-[11px] font-mono uppercase tracking-wider text-muted font-semibold mb-3">
                          Réalisations clés
                        </h4>
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                              <span className="text-sm text-foreground/90">
                                {achievement}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {exp.technologies.length > 0 && (
                      <div className="mt-5 pt-5 border-t border-border">
                        <div className="flex flex-wrap gap-1.5">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-lg bg-surface-elevated border border-border text-xs font-mono text-foreground/85"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
