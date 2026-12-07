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
  AlertCircle,
  Sparkles,
  Copy,
  Check,
  ExternalLink,
} from "lucide-react";
import { Section } from "@/components/ui/section-wrapper";
import { personalInfo, socialLinks, contactInfo } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const WEB3FORMS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY ||
  "64a98da3-2e0c-470c-acf1-c5ccaa271759";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

interface SubmitResult {
  ok: boolean;
  message?: string;
}

async function submitToWeb3Forms(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<SubmitResult> {
  const fullSubject = `[Portfolio] ${payload.subject}`;

  const parseResponse = async (response: Response): Promise<SubmitResult> => {
    const raw = await response.text();
    try {
      const json = JSON.parse(raw) as { success?: boolean; message?: string };
      return {
        ok: Boolean(response.ok && json.success),
        message: json.message,
      };
    } catch {
      const isHtmlSuccess =
        response.ok && /form submitted successfully/i.test(raw);
      return {
        ok: isHtmlSuccess,
        message: isHtmlSuccess
          ? "Message envoyé avec succès !"
          : undefined,
      };
    }
  };

  try {
    const jsonResponse = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        from_name: `Portfolio — ${personalInfo.name}`,
        name: payload.name,
        email: payload.email,
        replyto: payload.email,
        subject: fullSubject,
        message: payload.message,
      }),
    });

    const parsed = await parseResponse(jsonResponse);
    if (parsed.ok) return parsed;
  } catch {
    // Fall back to simple FormData request if JSON preflight/request is blocked
  }

  const formPayload = new FormData();
  formPayload.append("access_key", WEB3FORMS_KEY);
  formPayload.append("from_name", `Portfolio — ${personalInfo.name}`);
  formPayload.append("name", payload.name);
  formPayload.append("email", payload.email);
  formPayload.append("replyto", payload.email);
  formPayload.append("subject", fullSubject);
  formPayload.append("message", payload.message);

  const formResponse = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: {
      Accept: "application/json",
    },
    body: formPayload,
  });

  return parseResponse(formResponse);
}

export default function Contact() {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    botcheck: false,
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [sentSuccess, setSentSuccess] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const [copiedValue, setCopiedValue] = React.useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (sentSuccess) setSentSuccess(false);
    if (submitError) setSubmitError(null);
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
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

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      formData.subject.trim() || "Contact depuis le Portfolio"
    );
    const body = encodeURIComponent(
      [
        formData.name.trim() ? `Nom : ${formData.name.trim()}` : "",
        formData.email.trim() ? `Email : ${formData.email.trim()}` : "",
        "",
        formData.message.trim(),
      ]
        .filter((line, idx) => idx === 2 || Boolean(line))
        .join("\n")
    );
    return `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.botcheck) {
      return;
    }

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !subject || !message) {
      const msg = "Veuillez remplir tous les champs du formulaire.";
      setSubmitError(msg);
      toast.error(msg);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      const msg = "Veuillez saisir une adresse email valide.";
      setSubmitError(msg);
      toast.error(msg);
      return;
    }

    setIsSubmitting(true);
    setSentSuccess(false);
    setSubmitError(null);

    try {
      const result = await submitToWeb3Forms({ name, email, subject, message });

      if (result.ok) {
        setSentSuccess(true);
        toast.success("Message envoyé avec succès !", {
          description: "Je vous répondrai dans les plus brefs délais.",
          icon: <CheckCircle2 className="w-4 h-4 text-primary" />,
        });
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
          botcheck: false,
        });
      } else {
        const errMsg =
          result.message ||
          "L'envoi automatique a été bloqué ou refusé. Utilisez l'envoi direct par email ci-dessous.";
        setSubmitError(errMsg);
        toast.error("Échec de l'envoi du message", {
          description: errMsg,
        });
      }
    } catch {
      const errMsg =
        "Impossible de joindre le service d'envoi (connexion ou bloqueur de requêtes). Vous pouvez envoyer votre message directement par email ci-dessous.";
      setSubmitError(errMsg);
      toast.error("Erreur de connexion", {
        description:
          "Vérifiez votre connexion ou utilisez le bouton d'envoi par email.",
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
          <form
            noValidate
            onSubmit={handleSubmit}
            className="bento-card p-6 sm:p-8"
          >
            <input
              type="checkbox"
              name="botcheck"
              checked={formData.botcheck}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  botcheck: e.target.checked,
                }))
              }
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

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
                value={formData.message}
                onChange={handleChange}
                placeholder="Décrivez votre besoin ou votre message..."
                className="w-full px-4 py-3 rounded-xl bg-surface-elevated/60 border border-border text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
              />
            </div>

            {sentSuccess && (
              <div
                role="status"
                className="mb-5 flex items-center gap-3 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-foreground"
              >
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                <span>
                  Merci ! Votre message a bien été envoyé, je vous répondrai rapidement.
                </span>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="mb-5 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-foreground space-y-2.5"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Envoyer directement par email ({personalInfo.email})
                </a>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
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

              <a
                href={buildMailtoHref()}
                className="btn-secondary w-full sm:w-auto"
              >
                <Mail className="w-4 h-4 text-primary" />
                Ouvrir dans Email
              </a>
            </div>
          </form>
        </motion.div>
      </div>
    </Section>
  );
}
