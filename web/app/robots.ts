import type { MetadataRoute } from "next";
import { publicSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const publicUrl = publicSiteUrl();
  return {
    rules: {
      userAgent: "*",
      ...(publicUrl ? { allow: "/", disallow: ["/api/"] } : { disallow: "/" }),
    },
    ...(publicUrl ? { sitemap: new URL("/sitemap.xml", publicUrl).toString() } : {}),
  };
}
