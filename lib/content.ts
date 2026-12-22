import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import { parse } from "yaml";
import { categories, type Entry, safeHref } from "./catalog";
export type Collection = "blog" | "projects";
export interface Document {
  meta: Entry;
  body: string;
  minutes: number;
}
export const documents = cache((collection: Collection): Document[] => {
  const dir = path.join(process.cwd(), "content", collection);
  const result = fs
    .readdirSync(dir)
    .filter((f) => /\.mdx?$/.test(f))
    .map((file) => {
      const source = fs
        .readFileSync(path.join(dir, file), "utf8")
        .replace(/^\uFEFF/, "")
        .replace(/\r\n/g, "\n");
      const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source);
      if (!match) throw new Error("Missing frontmatter in " + file);
      const meta: Entry = parse(match[1]);
      const invalid = () => {
        throw new Error("Invalid frontmatter in " + file);
      };
      if (
        !meta ||
        !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(meta.slug) ||
        meta.slug !== file.replace(/\.mdx?$/, "") ||
        ![meta.title, meta.description, meta.category].every(
          (v) => typeof v === "string" && v.trim(),
        ) ||
        !Array.isArray(meta.tags) ||
        !meta.tags.every((v) => typeof v === "string") ||
        typeof meta.featured !== "boolean" ||
        typeof meta.draft !== "boolean"
      )
        invalid();
      if (
        collection === "blog" &&
        (!categories.some((c) => c === meta.category) ||
          !validDate(meta.published) ||
          (meta.updated && !validDate(meta.updated)))
      )
        invalid();
      if (
        collection === "projects" &&
        !["Completed", "In Progress", "Planned"].includes(meta.status || "")
      )
        invalid();
      if (meta.repository && !safeHref(meta.repository)) invalid();
      if (
        meta.coverImage &&
        (!meta.coverImage.startsWith("/") ||
          !safeHref(meta.coverImage) ||
          !fs.existsSync(path.join(process.cwd(), "public", meta.coverImage)))
      )
        invalid();
      const body = match[2].trim();
      return {
        meta,
        body,
        minutes: Math.max(1, Math.ceil(body.split(/\s+/).length / 200)),
      };
    })
    .filter((doc) => !doc.meta.draft);
  if (new Set(result.map((d) => d.meta.slug)).size !== result.length)
    throw new Error("Duplicate slug in " + collection);
  return result.sort(
    (a, b) =>
      (b.meta.published || "").localeCompare(a.meta.published || "") ||
      Number(b.meta.featured) - Number(a.meta.featured) ||
      a.meta.title.localeCompare(b.meta.title),
  );
});
function validDate(value: unknown) {
  return (
    typeof value === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString().startsWith(value)
  );
}
export function entry(collection: Collection, slug: string) {
  return documents(collection).find((doc) => doc.meta.slug === slug);
}
