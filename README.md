# 🚀 Flyer Digital - Matteo Dev-Web

Un flyer numérique moderne, réactif et optimisé pour le partage, conçu pour un Développeur Web Full Stack. Ce projet allie un design system « Cyber/Neon » à des performances techniques de pointe pour offrir une expérience utilisateur (UX) optimale sur mobile.

## 📑 Sommaire

- [Fonctionnalités](#-fonctionnalités)
- [Stack technique](#-stack-technique)
- [Démarrage rapide](#-démarrage-rapide)
- [Personnalisation](#-personnalisation)
- [Structure du projet](#-structure-du-projet)
- [Licence](#-licence)

---

## ✨ Fonctionnalités

| Fonctionnalité                    | Description                                                                                                      |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 📱 **Mobile-First**               | Design compact qui tient sur un seul écran de smartphone, sans défilement (One-Screen).                          |
| 🔗 **QR Code interactif**         | Génération dynamique d'un QR Code redirigeant vers un moyen de contact (Snapchat, Email).                        |
| 🎨 **Design system personnalisé** | Thème sombre à accents néon (Cyan/Orange), basé sur les variables CSS natives de Tailwind CSS v4.                |
| 🖨️ **Export PDF natif**           | Feuille de style dédiée (`@media print`) pour un PDF au format A4, sans les éléments d'interface.                |
| 🔒 **Sécurité renforcée**         | Content Security Policy (CSP) stricte avec nonce et en-têtes HTTP sécurisés contre les failles XSS.              |
| 🔍 **SEO optimisé**               | Open Graph, Twitter Cards, données structurées (JSON-LD), `sitemap.xml` et `robots.txt` générés automatiquement. |

---

## 🧰 Stack technique

| Domaine                 | Technologie                                               |
| ----------------------- | --------------------------------------------------------- |
| Framework               | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) |
| UI & styles             | React 19, [Tailwind CSS v4](https://tailwindcss.com/)     |
| Langage                 | [TypeScript](https://www.typescriptlang.org/)             |
| Gestionnaire de paquets | [pnpm](https://pnpm.io/)                                  |
| QR Code                 | `react-qr-code`                                           |
| Polices                 | Space Grotesk & Share Tech Mono (via `next/font`)         |

---

## 🚀 Démarrage rapide

### Prérequis

- Node.js (version 20 ou supérieure)
- pnpm installé globalement

### Installation

1. Clone le dépôt :

   ```bash
   git clone https://github.com/MacFly-99/Flyer-DevWeb.git
   cd flyer
   ```

2. Installe les dépendances :

   ```bash
   pnpm install
   ```

3. Lance le serveur de développement :

   ```bash
   pnpm dev
   ```

4. Ouvre [http://localhost:3000](http://localhost:3000) dans ton navigateur.

### Build de production

Pour vérifier le projet avant déploiement :

```bash
pnpm build
pnpm start
```

---

## 🎯 Personnalisation

Toutes les données affichées sur le flyer (nom, compétences, offres, contact, horaires) sont centralisées dans un seul fichier : **`lib/flyerData.ts`**.

Pour modifier les informations, il suffit d'éditer l'objet `defaultFlyerData`. Le design s'adapte automatiquement.

---

## 📂 Structure du projet

```text
flyer/
├── app/                  # Routes, Layout, Sitemap, Robots, SEO
│   ├── globals.css       # Configuration Tailwind v4 et styles d'impression
│   ├── layout.tsx        # Layout racine et métadonnées globales
│   ├── page.tsx          # Composant principal du flyer (UI + JSON-LD)
│   ├── robots.ts         # Génération dynamique de robots.txt
│   └── sitemap.ts        # Génération dynamique du sitemap
├── components/           # Composants réutilisables
│   └── ShareToolbar.tsx  # Barre de partage (Web Share API, Email, Social)
├── lib/                  # Logique et données
│   ├── flyerData.ts      # Source de vérité (données personnelles, offres, etc.)
│   └── polyfills-stub.ts # Stub pour désactiver les polyfills legacy
├── public/               # Assets statiques (images, favicon)
├── proxy.ts              # Middleware de sécurité (CSP & Nonce)
├── next.config.ts        # Configuration Next.js (Turbopack, Headers)
└── package.json          # Dépendances et scripts
```

---

## 📄 Licence

Ce projet est sous **licence propriétaire**. Le code source est la propriété exclusive de Matteo DevWeb : toute copie, modification ou distribution du code est strictement interdite.

Le partage du rendu visuel (le flyer lui-même) est autorisé. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

<p align="center">Conçu et développé avec passion par <strong>MacFly-99</strong>.</p>
