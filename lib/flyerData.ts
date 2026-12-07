export interface FlyerData {
  identity: {
    firstName: string;
    lastName: string;
    title: string;
    catchphrase: string;
  };
  skills: {
    frontend: string[];
    backend: string[];
    tools: string[];
  };
  pricing: {
    service: string;
    description: string;
    price: string;
    unit: string;
    highlight?: boolean;
  }[];
  contact: {
    email: string;
    phone?: string;
    github: string;
    linkedin: string;
    website: string;
  };
  hours: {
    day: string;
    slots: string;
  }[];
}

export const defaultFlyerData: FlyerData = {
  identity: {
    firstName: "Matteo",
    lastName: "Ventura",
    title: "Développeur Web Full Stack",
    catchphrase:
      "Je transforme vos idées en applications web modernes, performantes et sécurisées.",
  },
  skills: {
    frontend: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "HTML/CSS",
      "Bootstrap",
      "Framer Motion",
      "Angular.js",
    ],
    backend: [
      "Python/Django",
      "Node.js",
      "Express.js",
      "Prisma",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Java Spring Boot",
    ],
    tools: [
      "Docker",
      "Git",
      "GitHub Actions",
      "Mermaid",
      "Vercel",
      "Vitest",
      "Postman",
      "Lighthouse",
    ],
  },
  pricing: [
    {
      service: "Site Vitrine",
      description:
        "Site one-page ou 3-4 pages. Design sur mesure, responsive et optimisé pour le référencement (SEO) de base.",
      price: "À partir de 800€",
      unit: "projet",
      highlight: true,
    },
    {
      service: "MVP / Application Web",
      description:
        "Développement d'une première version fonctionnelle de votre outil métier ou SaaS. Cadrage précis du périmètre inclus.",
      price: "À partir de 3 500€",
      unit: "projet",
    },
    {
      service: "Maintenance & TMA",
      description:
        "Évolutions, corrections de bugs, monitoring et suivi technique de vos projets existants.",
      price: "50€ / h",
      unit: "horaire",
    },
  ],
  contact: {
    email: "contact@matteo-ventura.fr",
    github: "github.com/MacFly-99",
    linkedin: "linkedin.com/in/matteo-ventura",
    website: "matteo-ventura-portfolio.vercel.app",
  },
  hours: [
    { day: "Lundi - Vendredi", slots: "08:00 - 20:00" },
    { day: "Samedi", slots: "Sur rendez-vous" },
    { day: "Dimanche", slots: "Sur rendez-vous" },
  ],
};
