import Link from "next/link";
import {
  Activity,
  Layers3,
  Network,
  ScanEye,
  Workflow,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import { dateLabel, type Entry } from "@/lib/catalog";
const icons = {
  exposurex: Layers3,
  "sentinel-sophos-edr": ShieldCheck,
  "elastic-pfsense": Network,
  "shuffle-soar": Workflow,
  "splunk-suricata-botsv3": Activity,
};
export function ProjectCard({ item }: { item: Entry }) {
  const Icon = icons[item.slug as keyof typeof icons] || ScanEye;
  return (
    <article className="project-card">
      <div className="flex items-center justify-between gap-3">
        <span className="tile-icon">
          <Icon size={24} />
        </span>
        <span className="status">{item.status}</span>
      </div>
      <p className="kicker">{item.category}</p>
      <h3>
        <Link href={"/projects/" + item.slug}>{item.title}</Link>
      </h3>
      <p>{item.description}</p>
      <Tags tags={item.tags} />
      <Link
        className="card-link"
        href={"/projects/" + item.slug}
        aria-label={"View project: " + item.title}
      >
        View project
      </Link>
    </article>
  );
}
export function Tags({
  tags,
  className = "",
}: {
  tags: string[];
  className?: string;
}) {
  return (
    <ul className={className ? `tags ${className}` : "tags"}>
      {tags.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
export function ArticleRow({ item }: { item: Entry }) {
  return (
    <article className="article-row">
      <div>
        <p className="kicker">{item.category}</p>
        <h3>
          <Link href={"/blog/" + item.slug}>{item.title}</Link>
        </h3>
        <p>{item.description}</p>
      </div>
      {item.published && (
        <time dateTime={item.published}>{dateLabel(item.published)}</time>
      )}
    </article>
  );
}
export function PageIntro({
  title,
  description,
  section,
}: {
  title: string;
  description: string;
  section?: string;
}) {
  return (
    <div className="page-intro">
      {section && <p className="kicker">{section}</p>}
      <h1>{title}</h1>
      <p className="lede">{description}</p>
    </div>
  );
}
export function Breadcrumb({
  parent,
  title,
}: {
  parent: "Blog" | "Projects";
  title: string;
}) {
  return (
    <nav className="crumb" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <ChevronRight size={13} />
      <Link href={"/" + parent.toLowerCase()}>
        {parent === "Blog" ? "Learning Journal" : parent}
      </Link>
      <ChevronRight size={13} />
      <span>{title}</span>
    </nav>
  );
}
export function JsonLd({ data }: { data: object }) {
  return (
    <script type="application/ld+json">
      {JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
        /</g,
        "\\u003c",
      )}
    </script>
  );
}
