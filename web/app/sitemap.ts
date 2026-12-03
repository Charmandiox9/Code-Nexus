import type { MetadataRoute } from "next";
import { languages } from "@/lib/catalog";
import { localizedUrl, publicSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!publicSiteUrl()) return [];
  const entries: MetadataRoute.Sitemap = [];
  for (const path of ["/", "/sandbox", ...languages.map((language) => `/aprender/${language.slug}`)]) {
    const es = localizedUrl("es", path);
    const en = localizedUrl("en", path);
    if (!es || !en) continue;
    entries.push(
      { url: es, alternates: { languages: { es, en, "x-default": es } } },
      { url: en, alternates: { languages: { es, en, "x-default": es } } },
    );
  }
  return entries;
}
