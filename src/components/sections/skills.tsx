"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import {
  Monitor,
  Server,
  Database,
  Wrench,
  Box,
  Laptop,
} from "lucide-react";
import { Section } from "@/components/ui/section-wrapper";
import { skills } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface SkillCategory {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  barClass: string;
  data: { name: string; level: number }[];
}

const categories: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend & UI",
    icon: Monitor,
    accent: "text-primary bg-primary/10 border-primary/25",
    barClass: "from-primary to-secondary",
    data: skills.frontend,
  },
  {
    id: "backend",
    label: "Backend & Runtime",
    icon: Server,
    accent: "text-secondary bg-secondary/10 border-secondary/25",
    barClass: "from-secondary to-primary",
    data: skills.backend,
  },
  {
    id: "databases",
    label: "Bases de données",
    icon: Database,
    accent: "text-accent bg-accent/10 border-accent/25",
    barClass: "from-accent to-primary",
    data: skills.databases,
  },
  {
    id: "tools",
    label: "Outils & Qualité",
    icon: Wrench,
    accent: "text-primary bg-primary/10 border-primary/25",
    barClass: "from-primary to-secondary",
    data: skills.tools,
  },
  {
    id: "modeling",
    label: "Modélisation & Conception",
    icon: Box,
    accent: "text-secondary bg-secondary/10 border-secondary/25",
    barClass: "from-secondary to-primary",
    data: skills.modeling,
  },
  {
    id: "systems",
    label: "Systèmes & Bureautique",
    icon: Laptop,
    accent: "text-accent bg-accent/10 border-accent/25",
    barClass: "from-accent to-secondary",
    data: [...skills.operatingSystems, ...skills.office],
  },
];

function SkillBar({
  name,
  level,
  barClass,
  delay = 0,
  inView,
}: {
  name: string;
  level: number;
  barClass: string;
  delay?: number;
  inView: boolean;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-xs text-muted font-mono">{level}%</span>
      </div>
      <div className="relative h-2 rounded-full bg-surface-elevated overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{
            duration: 0.9,
            delay,
            ease: [0.215, 0.61, 0.355, 1],
          }}
          className={cn(
            "absolute inset-y-0 left-0 rounded-full bg-gradient-to-r",
            barClass
          )}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <Section
      id="skills"
      indexNumber="04"
      eyebrow="Savoir-Faire"
      title="Compétences Techniques"
      description="Technologies, langages et outils que j'utilise au quotidien pour concevoir, modéliser et déployer des applications."
    >
      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category, index) => {
          const Icon = category.icon;
          return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="bento-card-hover p-6 flex flex-col h-full"
              >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "w-11 h-11 rounded-xl border flex items-center justify-center",
                      category.accent
                    )}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-foreground">
                      {category.label}
                    </h3>
                    <p className="text-xs font-mono text-muted">
                      {category.data.length} compétences
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {category.data.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    barClass={category.barClass}
                    delay={0.15 + i * 0.06}
                    inView={inView}
                  />
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
