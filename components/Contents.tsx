import { List } from "lucide-react";
type Heading = { title: string; id: string };
export function Contents({ headings }: { headings: Heading[] }) {
  if (!headings.length) return null;
  const links = headings.map((h) => (
    <a key={h.id} href={"#" + h.id}>
      {h.title}
    </a>
  ));
  return (
    <aside className="toc">
      <nav aria-label="Table of contents">
        <div className="desktop-contents">
          <h2>On this page</h2>
          {links}
        </div>
        <details className="mobile-contents">
          <summary>
            <List size={17} />
            On this page
          </summary>
          {links}
        </details>
      </nav>
    </aside>
  );
}
