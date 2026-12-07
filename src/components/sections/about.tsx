"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import {
  User,
  Rocket,
  Code2,
  Award,
  Languages as LanguagesIcon,
  GraduationCap,
  Target,
  Heart,
  Lightbulb,
  MapPin,
} from "lucide-react";
import { Section, SectionCard } from "@/components/ui/section-wrapper";
import {
  personalInfo,
  projects,
  certifications,
  languages,
} from "@/data/portfolio";
import { cn, getInitials } from "@/lib/utils";

const highlights = [
  {
    icon: Code2,
    label: "Projets réalisés",
    value: String(projects.length),
    accent: "text-primary bg-primary/10 border-primary/25",
  },
  {
    icon: Award,
    label: "Certifications",
    value: String(certifications.length),
    accent: "text-secondary bg-secondary/10 border-secondary/25",
  },
  {
    icon: LanguagesIcon,
    label: "Langues",
    value: String(languages.length),
    accent: "text-accent bg-accent/10 border-accent/25",
  },
  {
    icon: GraduationCap,
    label: "Formation",
    value: "Bac +2",
    accent: "text-primary bg-primary/10 border-primary/25",
  },
];

const values = [
  {
    icon: Target,
    title: "Orienté Solutions",
    description:
      "Chaque fonctionnalité est pensée pour répondre à un besoin concret, avec une architecture claire et maintenable.",
  },
  {
    icon: Heart,
    title: "Souci du Détail",
    description:
      "J'accorde une attention particulière à l'expérience utilisateur, à la réactivité et à la propreté du code.",
  },
  {
    icon: Lightbulb,
    title: "Veille Continue",
    description:
      "Curieux et motivé, je me forme continuellement aux nouveaux outils web, bases de données et solutions IA.",
  },
];

export default function About() {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <Section
      id="about"
      indexNumber="01"
      eyebrow="Présentation"
      title="À propos de moi"
      description="Un développeur motivé qui transforme des besoins concrets en applications web fiables, modernes et faciles à utiliser."
    >
      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="bento-card p-6 sm:p-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-xl shadow-primary/20 mb-5">
                <span className="text-4xl sm:text-5xl font-display font-bold text-white">
                  {getInitials(personalInfo.name)}
                </span>
              </div>

              <h3 className="font-display font-bold text-2xl text-foreground">
                {personalInfo.name}
              </h3>
              <p className="text-primary font-medium text-sm mt-1">
                {personalInfo.title}
              </p>
              <div className="inline-flex flex-wrap items-center justify-center gap-2 text-xs text-muted font-mono mt-2 mb-6">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  {personalInfo.location}
                </span>
                {personalInfo.drivingLicense && (
                  <>
                    <span className="text-border">·</span>
                    <span>{personalInfo.drivingLicense}</span>
                  </>
                )}
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {["Clean Code", "Full-Stack", "Merise & UML", "Responsive UI"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-surface-elevated border border-border text-xs font-medium text-muted"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((h, i) => {
              const Icon = h.icon;
              return (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.15 + i * 0.06 }}
                  className="bento-card-hover p-4 sm:p-5"
                >
                  <div
                    className={cn(
                      "w-10 h-10 rounded-xl border flex items-center justify-center mb-3",
                      h.accent
                    )}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-display font-bold text-foreground">
                    {h.value}
                  </div>
                  <div className="text-xs text-muted mt-0.5">{h.label}</div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <div className="lg:col-span-7 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <SectionCard>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-bold text-xl text-foreground">
                  Mon Parcours
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-muted leading-relaxed">
                <p className="text-foreground font-medium">
                  Diplômé en Développement Digital option Web Full-Stack à l&apos;ISTA de Larache (2024–2026).
                </p>
                <p>
                  Passionné par le développement web et la conception de bases de données, j&apos;ai acquis une solide base pratique en PHP, JavaScript, HTML5/CSS3, Bootstrap et MySQL, ainsi qu&apos;en modélisation (Merise, UML).
                </p>
                <p>
                  Lors de mon stage à la Commune de Larache, j&apos;ai conçu et développé l&apos;application web <span className="text-foreground font-medium">e-RH Larache</span>, ce qui m&apos;a permis d&apos;appliquer mes compétences sur un projet réel de gestion.
                </p>
              </div>
            </SectionCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.18 }}
          >
            <SectionCard>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 border border-secondary/25 flex items-center justify-center">
                  <Rocket className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="font-display font-bold text-xl text-foreground">
                  Ma Méthode de Travail
                </h3>
              </div>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                J&apos;aborde chaque projet étape par étape : analyse des besoins, modélisation des données (Merise / UML), développement back-end sécurisé et réalisation d&apos;interfaces soignées et adaptées à tous les écrans. Sérieux, autonome et à l&apos;écoute, je m&apos;intègre facilement au sein d&apos;une équipe.
              </p>
            </SectionCard>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.24 + i * 0.06 }}
                  className="bento-card-hover p-5"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h4 className="font-display font-semibold text-base text-foreground mb-1.5">
                    {v.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {v.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
