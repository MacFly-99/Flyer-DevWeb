export interface FlyerData {
  identity: {
    firstName: string;
    lastName: string;
    title: string;
    catchphrase: string;
  };
  expertises: string[];
  pricing: {
    service: string;
    highlight?: boolean;
  }[];
  contact: {
    email: string;
    phone?: string;
    github: string;
    linkedin: string;
    /** Adresse du flyer (SEO, partage, sitemap), sans https:// */
    website: string;
    portfolio: string;
    instagram: string;
    qrCodeUrl: string;
  };
  hours: {
    day: string;
    slots: string;
  }[];
}

export const defaultFlyerData: FlyerData = {
  identity: {
    firstName: "Matteo",
    lastName: "Dev-Web",
    title: "Développeur Web Full Stack",
    catchphrase:
      "Je transforme vos idées en applications web modernes, performantes et sécurisées.",
  },
  expertises: [
    "Performance & Optimisation (SEO)",
    "Accessibilité",
    "Audit & Sécurisation Web",
    "Architecture Cloud & Déploiement",
    "Design Responsive & UI/UX",
  ],
  pricing: [
    {
      service: "Site Vitrine",
      highlight: true,
    },
    {
      service: "MVP / Application Web",
    },
    {
      service: "Maintenance & TMA",
    },
  ],
  contact: {
    email: "contact.matteo.devweb@gmail.com",
    github: "github.com/MacFly-99",
    linkedin: "linkedin.com/in/matteo-ventura",
    website: "flyer-dev-web.vercel.app",
    portfolio: "matteo-devweb-portfolio.vercel.app",
    instagram: "instagram.com/matteo.devweb",
    qrCodeUrl: "https://snapchat.com/add/matteo.devweb",
  },
  hours: [
    { day: "Lundi - Vendredi", slots: "08:00 - 20:00" },
    { day: "Samedi", slots: "Sur rendez-vous" },
    { day: "Dimanche", slots: "Sur rendez-vous" },
  ],
};
