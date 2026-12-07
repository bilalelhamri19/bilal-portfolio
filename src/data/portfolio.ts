import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export const personalInfo = {
  name: "Bilal Elhamri",
  title: "Développeur Full-Stack",
  email: "bilalelhamri2006@gmail.com",
  phone: "0693885599",
  location: "Larache, Maroc",
  drivingLicense: "Permis B",
  github: "https://github.com/bilalelhamri19",
  linkedin: "https://linkedin.com/in/bilal-elhamri1",
  twitter: "",
  website: "",
  avatar: "",
  summary:
    "Développeur Full Stack récemment diplômé en Développement Digital, passionné par le développement web et les nouvelles technologies. Sérieux, motivé et autonome, je suis à la recherche d'une opportunité pour développer mes compétences, contribuer à des projets concrets et évoluer professionnellement.",
};

export const socialLinks = [
  {
    name: "GitHub",
    url: personalInfo.github,
    icon: Github,
  },
  {
    name: "LinkedIn",
    url: personalInfo.linkedin,
    icon: Linkedin,
  },
  {
    name: "Email",
    url: `mailto:${personalInfo.email}`,
    icon: Mail,
  },
  {
    name: "Téléphone",
    url: `tel:${personalInfo.phone}`,
    icon: Phone,
  },
];

export const contactInfo = [
  {
    name: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    icon: Mail,
  },
  {
    name: "Téléphone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
    icon: Phone,
  },
  {
    name: "Localisation",
    value: personalInfo.location,
    href: "#",
    icon: MapPin,
  },
];

export const experiences = [
  {
    id: 1,
    company: "Commune de Larache",
    role: "Développeur Full-Stack",
    startDate: "2026-04",
    endDate: "2026-05",
    description:
      "Stage pratique en tant que Développeur Full-Stack au sein de la Commune de Larache.",
    achievements: [
      "Analyse, conception et réalisation de l'application web e-RH Larache.",
    ],
    technologies: ["PHP", "JavaScript", "HTML5", "CSS3", "MySQL"],
  },
  {
    id: 2,
    company: "AJPRO",
    role: "Assistant en installation de systèmes sprinklers",
    startDate: "",
    endDate: "",
    description:
      "Assistant en installation de systèmes sprinklers pour la protection incendie.",
    achievements: [],
    technologies: [],
  },
  {
    id: 3,
    company: "PROMITY, Zone Automotive Tanger Med",
    role: "Assistant technicien en climatisation et courant faible",
    startDate: "",
    endDate: "",
    description:
      "Assistant technicien en climatisation et courant faible au sein de la Zone Automotive Tanger Med.",
    achievements: [],
    technologies: [],
  },
];

export interface ProjectItem {
  id: number;
  title: string;
  slug: string;
  category: string;
  overview: string;
  objectives: string;
  features: string[];
  technologies: string[];
  role: string;
  startDate: string;
  endDate: string;
  github: string;
  liveUrl: string;
  image: string;
  imageType: "logo" | "screenshot";
}

export const projects: ProjectItem[] = [
  {
    id: 1,
    title: "Tawassol",
    slug: "tawassol",
    category: "Application Web",
    overview:
      "Application web de communication et de mise en relation conçue de bout en bout, de l'analyse fonctionnelle à l'implémentation.",
    objectives:
      "Analyser les besoins, modéliser l'architecture de données et réaliser l'application web Tawassol avec une interface claire et fluide.",
    features: [
      "Analyse fonctionnelle et modélisation de la base de données MySQL",
      "Développement back-end en PHP et interactions dynamiques en JavaScript",
      "Interface responsive adaptée aux écrans desktop et mobile",
    ],
    technologies: ["PHP", "JavaScript", "HTML5", "CSS3", "MySQL"],
    role: "Développeur Web",
    startDate: "",
    endDate: "",
    github: "https://github.com/bilalelhamri19",
    liveUrl: "",
    image: "/project_tawassol.png",
    imageType: "logo",
  },
  {
    id: 2,
    title: "Coding Life",
    slug: "coding-life",
    category: "Site Web",
    overview:
      "Site web dédié à l'univers du développement et de la programmation, pensé avec une interface moderne et structurée.",
    objectives:
      "Concevoir et réaliser le site web Coding Life avec une mise en page responsive et des interactions front-end soignées.",
    features: [
      "Interface utilisateur moderne et navigation structurée",
      "Design entièrement responsive en HTML5 et CSS3",
      "Animations et interactivité en JavaScript vanilla",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript"],
    role: "Développeur Web",
    startDate: "",
    endDate: "",
    github: "https://github.com/bilalelhamri19",
    liveUrl: "",
    image: "/project_coding_life.png",
    imageType: "logo",
  },
  {
    id: 3,
    title: "Hotel Manager",
    slug: "hotel-manager",
    category: "Gestion Hôtelière",
    overview:
      "Application web de gestion hôtelière permettant de centraliser le suivi des chambres, des clients et des réservations.",
    objectives:
      "Concevoir et développer l'application web Hotel Manager pour simplifier l'organisation des réservations et l'exploitation quotidienne.",
    features: [
      "Gestion complète des réservations et disponibilités",
      "Administration du catalogue des chambres et tarifs",
      "Persistance relationnelle sécurisée sous PHP et MySQL",
    ],
    technologies: ["PHP", "MySQL", "JavaScript"],
    role: "Développeur Web",
    startDate: "",
    endDate: "",
    github: "https://github.com/bilalelhamri19",
    liveUrl: "",
    image: "/project_hotel_manager.png",
    imageType: "logo",
  },
  {
    id: 4,
    title: "Ila Al-Jannah",
    slug: "ila-al-jannah",
    category: "Plateforme Web",
    overview:
      "Plateforme web interactive et accessible regroupant lecture du Coran, Adhkar quotidiens, horaires de prière, boussole Qibla et suivi spirituel.",
    objectives:
      "Concevoir et réaliser une plateforme web complète, claire et accessible pour accompagner les utilisateurs au quotidien.",
    features: [
      "Lecture du Coran, Adhkar quotidiens, Noms d'Allah et compteur Tasbeeh",
      "Affichage des horaires de prière, boussole Qibla et rappel quotidien",
      "Interface bilingue claire avec défis quotidiens et parcours d'apprentissage",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "PHP"],
    role: "Développeur Web",
    startDate: "",
    endDate: "",
    github: "https://github.com/bilalelhamri19",
    liveUrl: "",
    image: "/project_ila_al_jannah.png",
    imageType: "screenshot",
  },
  {
    id: 5,
    title: "Calculatrice Scientifique",
    slug: "calculatrice-scientifique",
    category: "Outil Web",
    overview:
      "Application web de calculatrice scientifique offrant les fonctions mathématiques essentielles dans une interface claire et réactive.",
    objectives:
      "Réaliser une calculatrice scientifique précise côté serveur et front-end avec gestion des expressions et affichage lisible.",
    features: [
      "Opérations trigonométriques, logarithmiques, puissances et racines",
      "Basculement des modes d'angles et touches d'effacement rapide",
      "Interface ergonomique inspirée d'un affichage numérique haute lisibilité",
    ],
    technologies: ["PHP", "CSS3"],
    role: "Développeur",
    startDate: "",
    endDate: "",
    github: "https://github.com/bilalelhamri19",
    liveUrl: "",
    image: "/project_calculator.png",
    imageType: "screenshot",
  },
  {
    id: 6,
    title: "Gestion des Stagiaires",
    slug: "gestion-stagiaires",
    category: "Tableau de Bord RH",
    overview:
      "Application web dédiée à la gestion, au suivi administratif et à l'encadrement des stagiaires au sein d'une organisation.",
    objectives:
      "Réaliser un outil centralisé facilitant le suivi des stagiaires, des candidatures et des dossiers sous PHP, Bootstrap et MySQL.",
    features: [
      "Tableau de bord de suivi des stagiaires actifs et des dossiers",
      "Gestion complète des profils, affectations et encadrements",
      "Interface responsive construite avec Bootstrap et base MySQL",
    ],
    technologies: ["PHP", "Bootstrap", "MySQL"],
    role: "Développeur",
    startDate: "",
    endDate: "",
    github: "https://github.com/bilalelhamri19",
    liveUrl: "",
    image: "/project_gestion_stagiaires.png",
    imageType: "screenshot",
  },
];

export const skills = {
  frontend: [
    { name: "JavaScript", level: 85 },
    { name: "HTML5", level: 90 },
    { name: "CSS3", level: 85 },
    { name: "Bootstrap", level: 80 },
  ],
  backend: [
    { name: "PHP", level: 85 },
    { name: "Python", level: 75 },
    { name: "Node.js", level: 70 },
  ],
  languages: [
    { name: "JavaScript", level: 85 },
    { name: "PHP", level: 85 },
    { name: "Python", level: 75 },
  ],
  databases: [
    { name: "MySQL", level: 85 },
    { name: "MongoDB", level: 75 },
  ],
  frameworks: [
    { name: "Node.js", level: 70 },
  ],
  tools: [
    { name: "Git", level: 85 },
    { name: "GitLab", level: 80 },
    { name: "SonarQube", level: 70 },
    { name: "Astah", level: 75 },
  ],
  operatingSystems: [
    { name: "Windows 10/11", level: 95 },
    { name: "Linux", level: 80 },
  ],
  office: [
    { name: "Word", level: 90 },
    { name: "Excel", level: 85 },
    { name: "PowerPoint", level: 85 },
  ],
  projectManagement: [
    { name: "Merise", level: 85 },
    { name: "UML", level: 80 },
  ],
  modeling: [
    { name: "Merise", level: 85 },
    { name: "UML", level: 80 },
  ],
};

export const education = [
  {
    id: 1,
    institution: "Institut Spécialisé de Technologie Appliquée (Larache)",
    diploma: "Diplôme de Technicien spécialisé en Développement Digital Option Web Full Stack",
    startDate: "2024",
    endDate: "2026",
    description: "Formation approfondie en développement web, création d'applications, et gestion de projets.",
    gpa: "",
    achievements: [],
  },
  {
    id: 2,
    institution: "Lycée Qualifiant ibnou al athir (Arbaoua)",
    diploma: "Baccalauréat en science physique",
    startDate: "2023",
    endDate: "2024",
    description: "Enseignement scientifique axé sur la physique et la chimie.",
    gpa: "",
    achievements: [],
  },
];

export const certifications = [
  {
    id: 1,
    name: "Introduction to Python Programming",
    issuer: "Edraak إدراك",
    date: "2026-08",
    credentialId: "3825a7ea85ad42d0a6e379311592b919",
    credentialUrl: "https://www.edraak.org",
    skills: ["Python", "Programmation"],
  },
  {
    id: 2,
    name: "Advanced Excel",
    issuer: "Edraak إدراك",
    date: "2026-08",
    credentialId: "51c7180983b6413cb38bcd885aa0cc08",
    credentialUrl: "https://www.edraak.org",
    skills: ["Excel", "Microsoft Office"],
  },
  {
    id: 3,
    name: "Programming with JavaScript",
    issuer: "Meta",
    date: "2026-07",
    credentialId: "QJW5BGNAT7HH",
    credentialUrl: "https://www.coursera.org",
    skills: ["JavaScript", "Développement Web"],
  },
  {
    id: 4,
    name: "HTML and CSS in depth",
    issuer: "Meta",
    date: "2026-07",
    credentialId: "URG4Y0W7RU7L",
    credentialUrl: "https://www.coursera.org",
    skills: ["HTML5", "CSS3", "Développement Web"],
  },
  {
    id: 5,
    name: "One Million Prompters",
    issuer: "Dubai Future Foundation",
    date: "2026-07",
    credentialId: "",
    credentialUrl: "https://www.dubaifuture.ae",
    skills: ["ChatGPT", "Intelligence Artificielle"],
  },
  {
    id: 6,
    name: "Sites Web efficaces",
    issuer: "HP LIFE",
    date: "2026-06",
    credentialId: "2e2124d3-54c9-4f8b-a8e3-56a1bdb6429a",
    credentialUrl: "https://www.life.hp.com",
    skills: ["Développement Web", "Marketing Digital"],
  },
  {
    id: 7,
    name: "Claude Platform 101",
    issuer: "Anthropic",
    date: "2026-06",
    credentialId: "",
    credentialUrl: "https://www.anthropic.com",
    skills: ["Intelligence Artificielle", "Claude AI"],
  },
  {
    id: 8,
    name: "Building with the Claude API",
    issuer: "Anthropic",
    date: "2026-06",
    credentialId: "",
    credentialUrl: "https://www.anthropic.com",
    skills: ["Claude API", "Intelligence Artificielle"],
  },
  {
    id: 9,
    name: "JavaScript Essentials 1",
    issuer: "Cisco Networking Academy",
    date: "2026-06",
    credentialId: "7d29efe1-c7a3-4a60-bd0a-b8e53ef0219d",
    credentialUrl: "https://www.netacad.com",
    skills: ["JavaScript", "Développement Web"],
  },
  {
    id: 10,
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "2026-07",
    credentialId: "538a76a1-6905-47ad-88d8-847394f656b1",
    credentialUrl: "https://www.netacad.com",
    skills: ["Cybersécurité", "Réseaux"],
  },
  {
    id: 11,
    name: "Attestation de Fin de Stage",
    issuer: "Commune de Larache",
    date: "2026-06",
    credentialId: "",
    credentialUrl: "#",
    skills: ["Développement Web", "React.js", "PHP", "MySQL"],
  },
];

export const languages = [
  { name: "Arabe", level: "Langue maternelle", proficiency: 100 },
  { name: "Français", level: "Intermédiaire", proficiency: 65 },
  { name: "Anglais", level: "Débutant", proficiency: 40 },
];

export const softSkills = [
  {
    name: "Communication efficace",
    description: "Capacité à échanger des idées de manière claire et concise.",
    icon: "message-square",
  },
  {
    name: "Gestion du temps",
    description: "Priorisation et respect des délais.",
    icon: "clock",
  },
  {
    name: "Motivation",
    description: "Engagement et volonté d'apprendre et de progresser.",
    icon: "zap",
  },
  {
    name: "Esprit d'équipe",
    description: "Collaboration et entraide pour atteindre des objectifs communs.",
    icon: "users",
  },
  {
    name: "Travail en équipe",
    description: "Capacité à travailler harmonieusement avec d'autres personnes.",
    icon: "handshake",
  },
  {
    name: "Adaptabilité",
    description: "Flexibilité face aux changements et aux nouvelles situations.",
    icon: "sparkles",
  },
];

export const navLinks = [
  { name: "Accueil", href: "#home" },
  { name: "À propos", href: "#about" },
  { name: "Expérience", href: "#experience" },
  { name: "Projets", href: "#projects" },
  { name: "Compétences", href: "#skills" },
  { name: "Formation", href: "#education" },
  { name: "Contact", href: "#contact" },
];
