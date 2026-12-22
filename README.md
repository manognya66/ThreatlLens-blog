# Threat Lens

Shashank Manognya R’s SOC analyst portfolio and learning journal. The Next.js App Router generates the profile pages, technical articles, project briefs, sitemap and robots file at build time. The blog filters, mobile menu, theme switch and clipboard controls run in the browser.

## Run locally

Use Node.js 24 and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To verify and serve a production build, run:

```sh
npm run typecheck
npm run lint
npm run build
npm start
```

## Publish on Vercel

1. Import the repository as a Vercel project and select the repository root. Use the **Next.js** framework preset and Node.js 24.
2. Keep the framework output directory setting. Use `npm ci` to install dependencies and `npm run build` to build.
3. Set `SITE_URL` to the public HTTPS origin of your portfolio. It supplies canonical URLs, structured data and sitemap entries. The Vercel production hostname is the fallback. Local development defaults to `http://localhost:3000`.
4. Deploy, then visit `/blog`, `/sitemap.xml`, `/resume` and a legacy URL such as `/networking/acl.html`. The latter should permanently redirect to `/blog/acl`.

The application uses local content and self-hosted fonts. No external account, database, API key or tracking script is needed to run it. The technologies named in project briefs describe those labs.

## Edit the profile and résumé

| File | Purpose |
| --- | --- |
| `data/profile.ts` | Name, introduction, contact links, education, verified certifications, training and interests |
| `data/experience.ts` | Public internship descriptions and work areas |
| `data/skills.ts` | Technical skill groups and the context in which each tool is used |
| `public/resume/Resume_Shashank_SOC_Analyst.pdf` | Downloadable résumé. Replace this file when the résumé changes. |
| `data/lab-resources.ts` | Topic index for Packet Tracer files, topology diagrams and lab PDFs |

The education, training, and professional experience sections use the supplied résumé. CCNA/CCNP and MCSA/MCSE appear as curricula. The five project pages summarize completed implementations described in the résumé and distinguish them from proposed follow-up exercises.

## Add an article

Create a reviewed local file in `content/blog/` with the extension `.md` or `.mdx`. Use the same lowercase, hyphenated string for its filename and slug. For example, `alert-triage-notes.mdx` might start with:

```yaml
---
title: "Alert triage notes"
slug: alert-triage-notes
description: "A review of the evidence to collect during alert triage."
category: Security Operations
tags: [Triage, Monitoring]
published: "2026-12-05"
updated: null
featured: false
draft: true
---
```

Use one of the six category names in `lib/catalog.ts`. Write the body below the frontmatter. Use level-two headings for the table of contents, fenced code blocks for copyable examples, and Markdown tables for structured evidence. Syntax highlighting includes `spl`, `kql`, `yara-l`, `python`, `powershell`, `bash` and `json`. Put screenshots in `public/screenshots/` and reference them as `![Description](/screenshots/file.png)`. An optional `coverImage` path supplies the social preview. Set a genuine `updated` date after a revision. Change `draft` to `false` to publish.

## Add a security project

Create `content/projects/<slug>.mdx`. Use an existing brief as a template. Supply `title`, `slug`, `description`, `category`, `tags` (technologies), `status`, `featured` and `draft`. Supported statuses are `Planned`, `In Progress` and `Completed`. Add a verified HTTPS `repository` URL when available.

Use headings for objectives, the lab environment, methodology, integrations, queries, investigation workflow and lessons. Add mappings and measured outcomes when supported by evidence. For an accessible architecture sequence, use `<Flow steps={['Log source', 'Collector', 'Analyst workspace']} />`. Markdown images support more detailed architecture diagrams and sanitized screenshots.

Only maintainers should author MDX. Local MDX supports executable expressions. Review imports, expressions, URLs and artifacts before publishing. Keep operational details from the internship in sanitized summaries.

## Migration record

| Original material | New location |
| --- | --- |
| 16 networking articles and 5 Windows Server articles | `content/blog/`, including 115 sections, 78 tables and 94 code blocks. Two password literals were replaced by interactive prompts. |
| 3 educational offensive-security articles | Defensive summaries at the original slugs. The original reports and 20 screenshots remain in the repository’s `penetration-testing/` archive, outside the public site. |
| 53 networking attachments | `public/labs/networking/`, indexed at `/labs`. Includes materials originally absent from article listings. |
| 31 standalone HTML files and their presentation assets | Replaced by App Router pages, shared components and MDX. Legacy page URLs use permanent redirects in `next.config.ts`. |
| Legacy JavaScript interactions | React controls for filtering, sharing, code copying, menu and theme. Search and filter state can be shared in the URL. |

The original site can be recovered from Git at commit `05efbc0`. Framework-generated HTML under `.next/` is local build output and is ignored by Git.

## Verification

Type checking, ESLint and the production build cover the application. The migration was also checked against a running production server:

| Flow | Verified behavior |
| --- | --- |
| Navigation and routing | All 31 old page URLs return permanent redirects. All 37 public pages appear in the sitemap. An unknown address returns the custom 404. |
| Reading | Article section links reach their headings. Code copying preserves the command text. Link copying returns the article URL. Topology images decode and the PDF résumé downloads. |
| Discovery | The category, tag and text controls update results and the URL. Clearing the filters restores all 24 articles. The lab library expands by topic. |
| Appearance and keyboard use | A theme choice survives reload. The mobile menu opens, navigates and closes with Escape. Mobile article contents expand on request. |
| Responsive layout | Home, Blog, Projects, a project brief, a long technical article, Contact and the lab library fit 360 px, 768 px and 1366 px viewports without horizontal page overflow. |
