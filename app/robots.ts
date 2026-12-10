import type { MetadataRoute } from "next";
import { defaultFlyerData } from "@/lib/flyerData";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = `https://${defaultFlyerData.contact.website}`;

  return {
    // Ne pas bloquer /_next/ : Google a besoin du CSS et du JS pour afficher la page
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
