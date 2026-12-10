import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Content Security Policy.
// script-src garde 'unsafe-inline' : Next.js injecte des scripts inline et une
// CSP à nonce obligerait à rendre la page dynamiquement (plus lente, sans cache CDN).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  // Aucun style inline en production (ne pas utiliser l'attribut style={{ }})
  `style-src 'self'${isDev ? " 'unsafe-inline'" : ""}`,
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  // Ne pas annoncer la technologie utilisée (en-tête X-Powered-By)
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  turbopack: {
    resolveAlias: {
      // Redirige le module de polyfills legacy de Next.js vers un stub neutre
      // pour éviter l'avertissement "Legacy JavaScript" de Lighthouse.
      "../build/polyfills/polyfill-module": "./lib/polyfills-stub.ts",
    },
  },
  experimental: {
    // Active les source maps côté serveur pour faciliter le débogage en production
    serverSourceMaps: true,
  },
};

export default nextConfig;
