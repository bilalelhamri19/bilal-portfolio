# Portfolio — Bilal Elhamri

Portfolio personnel de **Bilal Elhamri**, Développeur Web Full-Stack basé à Larache, Maroc.  
Conçu avec **Next.js 14 (App Router)**, **TypeScript** et **Tailwind CSS**, incluant le support complet des modes sombre et clair, des pages projets générées statiquement (SSG), une palette de commandes (`Ctrl+K`) et un formulaire de contact fonctionnel.

🔗 **Site en ligne :** [bilalelhamri.vercel.app](https://bilalelhamri.vercel.app)

## Fonctionnalités principales

- **Design Bento & Thème Clair / Sombre** : Palette émeraude/cyan via variables CSS, thème géré avec `next-themes`.
- **Navigation fluide & Recherche rapide** : Barre de navigation avec détection de section active (scroll-spy), défilement fluide **Lenis** et palette de commandes **cmdk** (`Ctrl+K` ou `/`).
- **Arrière-plan 3D** : Champ de particules interactif avec **Three.js / React Three Fiber** et repli automatique selon `prefers-reduced-motion` ou disponibilité WebGL.
- **Projets filtrables & Pages dédiées** : Filtrage par technologie et pages `/projects/[slug]` générées statiquement (`generateStaticParams`).
- **Parcours, Compétences & Certifications** : Chronologie d'expériences, barres de compétences animées, diplômes, certifications, langues et qualités professionnelles.
- **Contact & CV** : Formulaire connecté à **Web3Forms** avec validation, repli `FormData` / `mailto:`, copie rapide des coordonnées et téléchargement direct du CV en PDF.

## Stack technique

- **Framework :** Next.js 14 (App Router), React 18, TypeScript
- **Styles & UI :** Tailwind CSS, Radix UI Dialog, Lucide React, Sonner
- **Animations & 3D :** Framer Motion, Lenis, Three.js, React Three Fiber, Drei
- **SEO & Métadonnées :** `sitemap.ts`, `robots.ts`, `manifest.ts`, Open Graph & JSON-LD (`Person`)

## Installation & Démarrage local

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Vérifier le typage, le lint et compiler pour la production
npx tsc --noEmit
npm run lint
npm run build
```

## Structure du projet

```text
src/
├── app/
│   ├── projects/[slug]/   # Pages projets statiques (SSG)
│   ├── layout.tsx         # Layout global, polices, métadonnées & JSON-LD
│   ├── page.tsx           # Page d'accueil
│   ├── not-found.tsx      # Page 404 personnalisée
│   ├── icon.svg           # Icône du site
│   ├── manifest.ts        # Manifeste Web App
│   ├── robots.ts          # Règles robots.txt
│   └── sitemap.ts         # Sitemap dynamique
├── components/
│   ├── layout/            # Navbar & Footer
│   ├── providers/         # ThemeProvider, SmoothScroll & PageTransition
│   ├── sections/          # Hero, About, Experience, Projects, Skills, Education, Contact
│   └── ui/                # CommandPalette, ThemeToggle, HeroParticles, SectionWrapper
└── data/
    └── portfolio.ts       # Données centralisées du portfolio
```

## Contact

- **Email :** bilalelhamri2006@gmail.com
- **GitHub :** [github.com/bilalelhamri19](https://github.com/bilalelhamri19)
- **LinkedIn :** [linkedin.com/in/bilal-elhamri1](https://linkedin.com/in/bilal-elhamri1)
