import { notFound } from "next/navigation";
import { DocumentBody } from "@/components/DocumentBody";
import { Breadcrumb, Tags, JsonLd } from "@/components/Portfolio";
import { documents, entry } from "@/lib/content";
import { metadata as seo, person, site } from "@/lib/seo";
export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return documents("projects").map((d) => ({ slug: d.meta.slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params,
    d = entry("projects", slug);
  if (!d) notFound();
  return seo(
    d.meta.title,
    d.meta.description,
    "/projects/" + slug,
    false,
    d.meta.coverImage,
  );
}
export default async function Project({ params }: Props) {
  const { slug } = await params,
    d = entry("projects", slug);
  if (!d) notFound();
  const m = d.meta;
  return (
    <div className="wrap page">
      <JsonLd
        data={{
          "@type": "CreativeWork",
          name: m.title,
          description: m.description,
          author: person(),
          url: new URL("/projects/" + slug, site).href,
        }}
      />
      <Breadcrumb parent="Projects" title={m.title} />
      <div className="page-intro">
        <div className="flex items-center gap-4">
          <p className="kicker">{m.category}</p>
          <span className="status">{m.status}</span>
        </div>
        <h1>{m.title}</h1>
        <p className="lede">{m.description}</p>
        <Tags tags={m.tags} />
        {m.repository && (
          <a className="btn" href={m.repository}>
            GitHub repository
          </a>
        )}
      </div>
      <DocumentBody body={d.body} />
    </div>
  );
}
