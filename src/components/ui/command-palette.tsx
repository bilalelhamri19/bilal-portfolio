"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Command as CommandPrimitive } from "cmdk";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@radix-ui/react-dialog";
import {
  Search,
  Home,
  User,
  Briefcase,
  FolderKanban,
  Code2,
  GraduationCap,
  Mail,
  ArrowRight,
  FileDown,
  ExternalLink,
  Layers,
  SunMoon,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "@/components/providers/smooth-scroll";
import { navLinks, personalInfo, projects } from "@/data/portfolio";

const Command = CommandPrimitive as unknown as typeof CommandPrimitive & {
  Input: typeof CommandPrimitive.Input;
  List: typeof CommandPrimitive.List;
  Empty: typeof CommandPrimitive.Empty;
  Group: typeof CommandPrimitive.Group;
  Item: typeof CommandPrimitive.Item;
  Separator: typeof CommandPrimitive.Separator;
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "#home": Home,
  "#about": User,
  "#experience": Briefcase,
  "#projects": FolderKanban,
  "#skills": Code2,
  "#education": GraduationCap,
  "#contact": Mail,
};

interface CommandPaletteProps {
  className?: string;
}

export default function CommandPalette({ className }: CommandPaletteProps) {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { scrollTo } = useSmoothScroll();
  const { resolvedTheme, setTheme } = useTheme();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (
        (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) ||
        (e.key === "/" &&
          !["INPUT", "TEXTAREA", "SELECT"].includes(
            (e.target as HTMLElement)?.tagName || ""
          ))
      ) {
        e.preventDefault();
        setOpen((value) => !value);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = React.useCallback((command: () => unknown) => {
    setOpen(false);
    command();
  }, []);

  const navigateToSection = (href: string) => {
    if (pathname === "/") {
      scrollTo(href, { offset: -20 });
    } else {
      router.push(`/${href}`);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "flex items-center justify-center sm:justify-start gap-2 w-10 h-10 sm:w-auto sm:h-10 sm:px-3 rounded-xl border border-border bg-surface hover:bg-surface-elevated hover:border-primary/40 transition-all duration-200 text-sm text-muted hover:text-foreground",
          className
        )}
        aria-label="Ouvrir la palette de commandes"
        title="Rechercher (Ctrl+K)"
      >
        <Search className="w-4 h-4 shrink-0" />
        <span className="hidden md:inline">Rechercher...</span>
        <kbd className="ml-1 hidden lg:inline-flex h-5 items-center gap-1 rounded-md border border-border bg-surface-elevated px-1.5 text-[10px] font-mono font-medium text-muted">
          Ctrl K
        </kbd>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogPortal>
          <DialogOverlay className="fixed inset-0 z-[99] bg-black/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <DialogContent className="fixed left-[50%] top-[12%] z-[100] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-2xl border border-border bg-surface/95 p-0 shadow-2xl backdrop-blur-xl outline-none sm:top-[18%]">
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
            >
              <div className="sr-only">
                <DialogTitle>Palette de commandes</DialogTitle>
                <DialogDescription>
                  Rechercher et naviguer dans le portfolio
                </DialogDescription>
              </div>
              <Command className="w-full">
                <div className="flex items-center border-b border-border px-4">
                  <Search className="mr-2.5 h-4 w-4 shrink-0 text-muted" />
                  <Command.Input
                    autoFocus
                    placeholder="Tapez une commande, section ou projet..."
                    className="flex h-12 py-3 w-full rounded-md bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  />
                  <kbd className="hidden sm:inline-flex h-5 items-center rounded border border-border bg-surface-elevated px-1.5 text-[10px] font-mono text-muted">
                    Esc
                  </kbd>
                </div>
                <Command.List className="max-h-[400px] overflow-y-auto p-2">
                  <Command.Empty className="flex h-24 items-center justify-center text-sm text-muted">
                    Aucun résultat trouvé.
                  </Command.Empty>

                  <Command.Group
                    heading="Navigation"
                    className="px-2 py-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-muted"
                  >
                    {navLinks.map((link) => {
                      const Icon = iconMap[link.href] || Home;
                      return (
                        <Command.Item
                          key={link.name}
                          value={`${link.name} ${link.href}`}
                          onSelect={() => {
                            runCommand(() => navigateToSection(link.href));
                          }}
                          className="group flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground data-[selected=true]:bg-surface-elevated"
                        >
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary group-data-[selected=true]:bg-primary/20">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium">{link.name}</div>
                            <div className="text-xs text-muted truncate">
                              Aller à la section {link.name}
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 text-muted opacity-0 transition-all group-data-[selected=true]:opacity-100 group-data-[selected=true]:translate-x-0.5" />
                        </Command.Item>
                      );
                    })}
                  </Command.Group>

                  <Command.Separator className="my-2 h-px bg-border" />

                  <Command.Group
                    heading="Projets"
                    className="px-2 py-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-muted"
                  >
                    {projects.map((project) => (
                      <Command.Item
                        key={project.id}
                        value={`${project.title} ${project.category} ${project.technologies.join(" ")}`}
                        onSelect={() => {
                          runCommand(() =>
                            router.push(`/projects/${project.slug}`)
                          );
                        }}
                        className="group flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground data-[selected=true]:bg-surface-elevated"
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/10 text-secondary group-data-[selected=true]:bg-secondary/20">
                          <Layers className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium">{project.title}</div>
                          <div className="text-xs text-muted truncate">
                            {project.technologies.join(" · ")}
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted opacity-0 transition-all group-data-[selected=true]:opacity-100" />
                      </Command.Item>
                    ))}
                  </Command.Group>

                  <Command.Separator className="my-2 h-px bg-border" />

                  <Command.Group
                    heading="Actions rapides"
                    className="px-2 py-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-muted"
                  >
                    <Command.Item
                      value="Changer le thème mode clair sombre theme toggle"
                      onSelect={() => {
                        runCommand(() => {
                          setTheme(resolvedTheme === "dark" ? "light" : "dark");
                        });
                      }}
                      className="group flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground data-[selected=true]:bg-surface-elevated"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent">
                        <SunMoon className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">Changer de thème</div>
                        <div className="text-xs text-muted">
                          Basculer entre mode clair et mode sombre
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted opacity-0 transition-all group-data-[selected=true]:opacity-100" />
                    </Command.Item>

                    <Command.Item
                      value="Télécharger le CV Download CV PDF"
                      onSelect={() => {
                        runCommand(() => {
                          const link = document.createElement("a");
                          link.href = "/cv.pdf";
                          link.download = `${personalInfo.name}-CV.pdf`;
                          link.click();
                        });
                      }}
                      className="group flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground data-[selected=true]:bg-surface-elevated"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <FileDown className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">Télécharger le CV</div>
                        <div className="text-xs text-muted">
                          Enregistrer une copie PDF
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted opacity-0 transition-all group-data-[selected=true]:opacity-100" />
                    </Command.Item>

                    <Command.Item
                      value="Envoyer un Email Send Email"
                      onSelect={() => {
                        runCommand(() => {
                          window.location.href = `mailto:${personalInfo.email}`;
                        });
                      }}
                      className="group flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground data-[selected=true]:bg-surface-elevated"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">Envoyer un email</div>
                        <div className="text-xs text-muted">
                          {personalInfo.email}
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 text-muted opacity-0 transition-all group-data-[selected=true]:opacity-100" />
                    </Command.Item>

                    <Command.Item
                      value="Voir GitHub Profile"
                      onSelect={() => {
                        runCommand(() => {
                          window.open(
                            personalInfo.github,
                            "_blank",
                            "noopener,noreferrer"
                          );
                        });
                      }}
                      className="group flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground data-[selected=true]:bg-surface-elevated"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-elevated text-foreground">
                        <Code2 className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">Profil GitHub</div>
                        <div className="text-xs text-muted">
                          Ouvrir dans un nouvel onglet
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 text-muted opacity-0 transition-all group-data-[selected=true]:opacity-100" />
                    </Command.Item>
                  </Command.Group>
                </Command.List>
              </Command>
            </motion.div>
          </DialogContent>
        </DialogPortal>
      </Dialog>
    </>
  );
}
