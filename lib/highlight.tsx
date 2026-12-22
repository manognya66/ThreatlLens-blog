import { common, createLowlight } from "lowlight";
import { createElement, type ReactNode } from "react";
import type { RootContent } from "hast";
const hl = createLowlight(common);
import powershell from "highlight.js/lib/languages/powershell";
hl.register("powershell", powershell);
const vocab: Record<string, string> = {
  kql: "where project extend summarize join union render by on let ago bin count sort order desc asc and or contains has",
  spl: "search index sourcetype stats eval lookup table fields dedup timechart rex by where earliest latest count",
  "yara-l":
    "rule meta events match outcome condition over and or not nocase strings re",
};
for (const [name, keywords] of Object.entries(vocab)) {
  hl.register(name, (api) => ({
    name,
    case_insensitive: true,
    keywords,
    contains: [
      api.QUOTE_STRING_MODE,
      api.APOS_STRING_MODE,
      api.C_NUMBER_MODE,
      api.C_LINE_COMMENT_MODE,
    ],
  }));
}
function node(n: RootContent, key: number): ReactNode {
  if (n.type === "text") return n.value;
  if (n.type === "element")
    return createElement(
      "span",
      {
        key,
        className: (n.properties.className as string[] | undefined)?.join(" "),
      },
      n.children.map(node),
    );
  return null;
}
export function highlight(code: string, lang: string) {
  const normalized =
    (
      {
        ps1: "powershell",
        sh: "bash",
        shell: "bash",
        kusto: "kql",
        yaral: "yara-l",
      } as Record<string, string>
    )[lang] || lang;
  return hl.registered(normalized)
    ? hl.highlight(normalized, code).children.map(node)
    : code;
}
