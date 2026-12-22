import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyButton } from "@/components/CopyButton";
import { DocumentBody } from "@/components/DocumentBody";
import { Breadcrumb, JsonLd } from "@/components/Portfolio";
import { dateLabel } from "@/lib/catalog";
import { documents, entry } from "@/lib/content";
import { metadata as seo, person, site } from "@/lib/seo";
export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return documents("blog").map(({ meta }) => ({ slug: meta.slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const d = entry("blog", slug);
  if (!d) notFound();
  return seo(
    d.meta.title,
    d.meta.description,
    "/blog/" + slug,
    true,
    d.meta.coverImage,
  );
}
export default async function Article({ params }: Props) {
  const { slug } = await params,
    doc = entry("blog", slug);
  if (!doc) notFound();
  const m = doc.meta,
    all = documents("blog"),
    i = all.indexOf(doc);
  const related = all
    .filter((d) => d.meta.slug !== slug && d.meta.category === m.category)
    .sort(
      (a, b) =>
        b.meta.tags.filter((t) => m.tags.includes(t)).length -
        a.meta.tags.filter((t) => m.tags.includes(t)).length,
    )
    .slice(0, 3);
  return (
    <div className="wrap page">
      <JsonLd
        data={{
          "@type": "BlogPosting",
          headline: m.title,
          description: m.description,
          datePublished: m.published,
          dateModified: m.updated || m.published,
          author: person(),
          mainEntityOfPage: new URL("/blog/" + slug, site).href,
        }}
      />
      <Breadcrumb parent="Blog" title={m.title} />
      <div className="page-intro">
        <p className="kicker">{m.category}</p>
        <h1>{m.title}</h1>
        <p className="lede">{m.description}</p>
        <div className="article-meta">
          <time dateTime={m.published}>
            Published {dateLabel(m.published!)}
          </time>
          {m.updated && (
            <time dateTime={m.updated}>Updated {dateLabel(m.updated)}</time>
          )}
          <span>{doc.minutes} min read</span>
          <CopyButton url />
        </div>
        <ul className="tags">
          {m.tags.map((t) => (
            <li key={t}>
              <Link href={"/blog?tag=" + encodeURIComponent(t)}>{t}</Link>
            </li>
          ))}
        </ul>
      </div>
      <DocumentBody body={doc.body} />
      <nav className="adjacent" aria-label="Article navigation">
        {[
          { name: "Previous article", d: all[i + 1] },
          { name: "Next article", d: all[i - 1] },
        ].map(
          ({ name, d }) =>
            d && (
              <Link href={"/blog/" + d.meta.slug} key={name}>
                <small>{name}</small>
                {d.meta.title}
              </Link>
            ),
        )}
      </nav>
      {related.length > 0 && (
        <section className="related">
          <h2>Related reading</h2>
          {related.map((d) => (
            <Link key={d.meta.slug} href={"/blog/" + d.meta.slug}>
              {d.meta.title}
            </Link>
          ))}
        </section>
      )}
    </div>
  );
}
