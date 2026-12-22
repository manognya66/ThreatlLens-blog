import type { MetadataRoute } from "next";
import { documents } from "@/lib/content";
import { site } from "@/lib/seo";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...[
      "/",
      "/about",
      "/projects",
      "/blog",
      "/experience",
      "/resume",
      "/contact",
      "/labs",
    ].map((p) => ({ url: new URL(p, site).href })),
    ...(["blog", "projects"] as const).flatMap((c) =>
      documents(c).map(({ meta: m }) => ({
        url: new URL("/" + c + "/" + m.slug, site).href,
        lastModified: m.updated || m.published,
      })),
    ),
  ];
}
