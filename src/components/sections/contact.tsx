"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  User,
  MessageSquare,
  CheckCircle2,
  Sparkles,
  Copy,
  Check,
} from "lucide-react";
import { Section } from "@/components/ui/section-wrapper";
import { personalInfo, socialLinks, contactInfo } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const WEB3FORMS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY ||
  "64a98da3-2e0c-470c-acf1-c5ccaa271759";

export default function Contact() {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [sentSuccess, setSentSuccess] = React.useState(false);
  const [copiedValue, setCopiedValue] = React.useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (sentSuccess) setSentSuccess(false);
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedValue(value);
      toast.success(`${label} copié dans le presse-papiers`);
      setTimeout(() => setCopiedValue(null), 1800);
    } catch {
      toast.error("Impossible de copier automatiquement.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !subject || !message) {
      toast.error("Veuillez remplir tous les champs requis.");
      return;
    }

    setIsSubmitting(true);
    setSentSuccess(false);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          from_name: "Portfolio — Bilal Elhamri",
          botcheck: "",
          name,
          email,
          subject: `[Portfolio] ${subject}`,
          message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSentSuccess(true);
        toast.success("Message envoyé avec succès !", {
          description: "Je vous répondrai dans les plus brefs délais.",
          icon: <CheckCircle2 className="w-4 h-4 text-primary" />,
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        toast.error("Échec de l'envoi du message", {
          description:
            "Veuillez réessayer ou me contacter directement par email.",
        });
      }
    } catch {
      toast.error("Erreur de connexion", {
        description: "Vérifiez votre connexion internet et réessayez.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Section
      id="contact"
      indexNumber="06"
      eyebrow="Contact"
      title="Travaillons Ensemble"
      description="Un projet, une opportunité de stage ou d'emploi, ou une simple question ? N'hésitez pas à m'écrire."
    >
      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="bento-card p-6 sm:p-8">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center mb-5">
              <Mail className="w-6 h-6 text-primary" />
            </div>

            <h3 className="font-display font-bold text-2xl text-foreground mb-2">
              Informations de contact
            </h3>
            <p className="text-sm text-muted leading-relaxed mb-6">
              Disponible pour des opportunités en développement Full-Stack, en présentiel ou à distance.
            </p>

            <div className="space-y-3">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                const isLink = item.href !== "#";
                const isCopied = copiedValue === item.value;

                const content = (
                  <>
                    <div className="w-10 h-10 shrink-0 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-muted">
                        {item.name}
                      </div>
                      <div className="text-sm font-medium text-foreground truncate">
                        {item.value}
                      </div>
                    </div>
                  </>
                );

                return (
                  <div
                    key={item.name}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-border bg-surface-elevated/50 hover:border-primary/40 transition-colors"
                  >
                    {isLink ? (
                      <a
                        href={item.href}
                        className="flex items-center gap-3.5 min-w-0 flex-1"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center gap-3.5 min-w-0 flex-1">
                        {content}
                      </div>
                    )}

                    {isLink && (
                      <button
                        type="button"
                        onClick={() => handleCopy(item.value, item.name)}
                        className="w-9 h-9 shrink-0 rounded-lg border border-border bg-surface hover:bg-surface-elevated flex items-center justify-center text-muted hover:text-primary transition-colors"
                        aria-label={`Copier ${item.name}`}
                        title={`Copier ${item.name}`}
                      >
                        {isCopied ? (
                          <Check className="w-4 h-4 text-primary" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <h4 className="text-xs font-mono uppercase tracking-wider text-muted mb-3">
                Réseaux
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {socialLinks
                  .filter((s) => s.url.startsWith("http"))
                  .map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-surface hover:bg-surface-elevated hover:border-primary/40 text-sm font-medium text-foreground transition-all"
                      >
                        <Icon className="w-4 h-4 text-primary" />
                        <span>{social.name}</span>
                      </a>
                    );
                  })}
              </div>
            </div>
          </div>

          <div className="bento-card p-6 flex items-center gap-4">
            <div className="w-12 h-12 shrink-0 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h4 className="font-display font-bold text-base text-foreground">
                {personalInfo.location}
              </h4>
              <p className="text-xs text-muted mt-0.5">
                Ouvert aux opportunités au Maroc et en remote
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-[11px] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  Disponible immédiatement
                </span>
                {personalInfo.drivingLicense && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-elevated border border-border text-muted text-[11px] font-mono">
                    {personalInfo.drivingLicense}
                  </span>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <form onSubmit={handleSubmit} className="bento-card p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-7">
              <div className="w-11 h-11 rounded-xl bg-secondary/10 border border-secondary/25 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-foreground">
                  Envoyer un message
                </h3>
                <p className="text-xs sm:text-sm text-muted">
                  Réponse généralement sous 24 heures
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
                >
                  Nom complet
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Votre nom"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface-elevated/60 border border-border text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
                >
                  Adresse Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="vous@exemple.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface-elevated/60 border border-border text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="mb-4">
              <label
                htmlFor="subject"
                className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
              >
                Sujet
              </label>
              <div className="relative">
                <Sparkles className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Opportunité, collaboration, projet web..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface-elevated/60 border border-border text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
            </div>

            <div className="mb-6">
              <label
                htmlFor="message"
                className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                minLength={10}
                value={formData.message}
                onChange={handleChange}
                placeholder="Décrivez votre besoin ou votre message..."
                className="w-full px-4 py-3 rounded-xl bg-surface-elevated/60 border border-border text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
              />
            </div>

            {sentSuccess && (
              <div className="mb-5 flex items-center gap-3 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-foreground">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                <span>
                  Merci ! Votre message a bien été envoyé, je vous répondrai rapidement.
                </span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className={cn(
                "btn-primary w-full sm:w-auto",
                "disabled:opacity-60 disabled:cursor-not-allowed"
              )}
            >
              {isSubmitting ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="3"
                      className="opacity-25"
                    />
                    <path
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z"
                      className="opacity-75"
                    />
                  </svg>
                  Envoi en cours...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Envoyer le message
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </Section>
  );
}
