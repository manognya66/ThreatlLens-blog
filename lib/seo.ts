import type { Metadata } from "next";
import { profile } from "@/data/profile";
const host =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const site = new URL(
  process.env.SITE_URL || (host ? "https://" + host : "http://localhost:3000"),
);
export function metadata(
  title: string,
  description: string,
  pathname: string,
  article = false,
  image?: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: pathname },
    openGraph: {
      type: article ? "article" : "website",
      title,
      description,
      url: pathname,
      siteName: "Threat Lens",
      ...(image ? { images: [image] } : {}),
    },
    twitter: { card: "summary", title, description },
  };
}
export function person() {
  return {
    "@type": "Person",
    name: profile.name,
    jobTitle: "SOC Analyst",
    url: new URL("/about", site).href,
    sameAs: [profile.github, profile.linkedin],
  };
}
