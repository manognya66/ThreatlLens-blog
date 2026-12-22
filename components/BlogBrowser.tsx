"use client";
import { useSyncExternalStore } from "react";
import { Search } from "lucide-react";
import { categories, type Entry } from "@/lib/catalog";
import { ArticleRow } from "./Portfolio";
function subscribe(fn: () => void) {
  window.addEventListener("popstate", fn);
  window.addEventListener("blogfilter", fn);
  return () => {
    window.removeEventListener("popstate", fn);
    window.removeEventListener("blogfilter", fn);
  };
}
const old: Record<string, string> = {
  networking: categories[3],
  "windows-server": categories[4],
  pentest: categories[5],
  presec: categories[0],
};
export default function BlogBrowser({ items }: { items: Entry[] }) {
  const queryString = useSyncExternalStore(
    subscribe,
    () => location.search,
    () => "",
  );
  const params = new URLSearchParams(queryString),
    search = params.get("search") || "",
    raw = params.get("category") || "";
  const category = old[raw] || (categories.some((c) => c === raw) ? raw : ""),
    tag = params.get("tag") || "";
  const tags = [...new Set(items.flatMap((item) => item.tags))].sort();
  const filtered = items.filter(
    (p) =>
      (!category || p.category === category) &&
      (!tag || p.tags.includes(tag)) &&
      [p.title, p.category, p.description, ...p.tags]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  function update(key: string, value: string) {
    const url = new URL(location.href);
    if (key === "reset") url.search = "";
    else if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
    history.replaceState(null, "", url);
    window.dispatchEvent(new Event("blogfilter"));
  }
  return (
    <section id="archive">
      <div className="filters">
        <label className="search-field">
          <span>Search articles</span>
          <div>
            <Search size={18} />
            <input
              type="search"
              value={search}
              placeholder="Search titles, topics or tags"
              onChange={(e) => update("search", e.target.value)}
            />
          </div>
        </label>
        <label>
          Category
          <select
            aria-label="Category"
            value={category}
            onChange={(e) => update("category", e.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Tag
          <select
            aria-label="Tag"
            value={tag}
            onChange={(e) => update("tag", e.target.value)}
          >
            <option value="">All tags</option>
            {tags.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="results">
        <span role="status">
          {filtered.length} {filtered.length === 1 ? "article" : "articles"}
        </span>
        {(tag || category || search) && (
          <button className="text-link" onClick={() => update("reset", "")}>
            Clear filters
          </button>
        )}
      </div>
      {filtered.map((p) => (
        <ArticleRow item={p} key={p.slug} />
      ))}
      {!filtered.length && (
        <div className="empty">
          <h2>No matching articles</h2>
          <p>Try another search or clear the filters to browse all articles.</p>
        </div>
      )}
    </section>
  );
}
