import type { MetadataRoute } from "next";
import { defaultFlyerData } from "@/lib/flyerData";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `https://${defaultFlyerData.contact.website}`,
      // À mettre à jour uniquement quand le contenu change réellement
      lastModified: "2026-12-11",
    },
  ];
}
