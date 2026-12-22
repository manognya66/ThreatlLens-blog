import { Contents } from "./Contents";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import type { Root, RootContent } from "mdast";
import { isValidElement, type ComponentProps, type ReactNode } from "react";
import Image from "next/image";
import { CopyButton } from "./CopyButton";
import { safeHref } from "@/lib/catalog";
import { highlight } from "@/lib/highlight";

function label(n: RootContent): string {
  if ("value" in n) return String(n.value);
  return "children" in n ? n.children.map(label).join("") : "";
}
function CodeBlock({ children }: { children?: ReactNode }) {
  if (!isValidElement<{ className?: string; children?: string }>(children))
    return <pre>{children}</pre>;
  const lang = children.props.className?.replace(/^language-/, "") || "text";
  const code = String(children.props.children || "").replace(/\n$/, "");
  return (
    <div className="codebox">
      <div className="codebar">
        <span>{lang}</span>
        <CopyButton value={code} />
      </div>
      <pre>
        <code>{highlight(code, lang)}</code>
      </pre>
    </div>
  );
}
function Flow({ steps }: { steps: string[] }) {
  return (
    <ol className="flow" aria-label="Proposed architecture">
      {steps.map((s, i) => (
        <li key={i}>{s}</li>
      ))}
    </ol>
  );
}
function LocalImage({ src, alt }: { src?: string; alt?: string }) {
  if (!src?.startsWith("/") || !safeHref(src))
    throw new Error("Use a local path for article images: " + src);
  return (
    <a href={src} className="article-image">
      <Image
        src={src}
        alt={alt || ""}
        width={1100}
        height={680}
        sizes="(max-width: 860px) 94vw, 740px"
        style={{ width: "100%", height: "auto" }}
      />
    </a>
  );
}
const components = {
  Flow,
  img: LocalImage,
  pre: CodeBlock,
  a: ({ href, children }: ComponentProps<"a">) => {
    const url = safeHref(href);
    if (!url) throw new Error("Invalid content link: " + href);
    return (
      <a href={url} rel={url.startsWith("https:") ? "noreferrer" : undefined}>
        {children}
      </a>
    );
  },
  table: ({ children }: ComponentProps<"table">) => (
    <div className="table-scroll">
      <table>{children}</table>
    </div>
  ),
};
export async function DocumentBody({ body }: { body: string }) {
  const headings: { title: string; id: string }[] = [];
  const ids = new Set<string>();
  function toc() {
    return (tree: Root) => {
      for (const n of tree.children) {
        if (n.type !== "heading" || n.depth > 3) continue;
        const title = label(n);
        const base =
          title
            .toLowerCase()
            .replace(/[^\p{L}\p{N}]+/gu, "-")
            .replace(/^-|-$/g, "") || "section";
        let id = base,
          i = 1;
        while (ids.has(id)) id = base + "-" + ++i;
        ids.add(id);
        n.data = { ...n.data, hProperties: { id } };
        if (n.depth === 2) headings.push({ title, id });
      }
    };
  }
  const { default: Body } = await evaluate(body, {
    ...runtime,
    remarkPlugins: [remarkGfm, toc],
  });
  return (
    <div className="reading-layout">
      <article className="prose">
        <Body components={components} />
      </article>
      <Contents headings={headings} />
    </div>
  );
}
