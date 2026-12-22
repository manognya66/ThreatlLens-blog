export const categories = [
  "Security Operations",
  "SIEM and Detection Engineering",
  "SOAR and Security Automation",
  "Networking and Network Security",
  "Windows Server and Identity",
  "Offensive Security",
] as const;
export type ProjectStatus = "Completed" | "In Progress" | "Planned";
export interface Entry {
  title: string;
  slug: string;
  description: string;
  category: string;
  tags: string[];
  featured: boolean;
  draft: boolean;
  published?: string;
  updated?: string | null;
  status?: ProjectStatus;
  repository?: string;
  coverImage?: string;
}
export function dateLabel(value: string) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(value));
}
export function safeHref(value?: string) {
  if (
    !value ||
    /[\\\u0000-\u0020]/.test(
      value.trimStart().split(/[?#]/)[0].replace(/ /g, ""),
    )
  )
    return undefined;
  if (
    (value.startsWith("/") && !value.startsWith("//")) ||
    value.startsWith("#")
  )
    return value;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password
      ? url.href
      : undefined;
  } catch {
    return undefined;
  }
}
