import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 pt-28 pb-16">
      <div className="bento-card max-w-lg w-full p-8 sm:p-10 text-center">
        <div className="mx-auto mb-6 w-14 h-14 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary">
          <Compass className="w-7 h-7" />
        </div>
        <div className="font-mono text-xs uppercase tracking-widest text-primary mb-2">
          Erreur 404
        </div>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-3">
          Page introuvable
        </h1>
        <p className="text-sm sm:text-base text-muted leading-relaxed mb-8">
          La page ou le projet que vous recherchez n&apos;existe pas ou a été déplacé.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/" className="btn-primary w-full sm:w-auto">
            <ArrowLeft className="w-4 h-4" />
            Retour à l&apos;accueil
          </Link>
          <Link href="/#projects" className="btn-secondary w-full sm:w-auto">
            Voir les projets
          </Link>
        </div>
      </div>
    </div>
  );
}
