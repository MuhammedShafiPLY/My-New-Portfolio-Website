---
name: portfolio-seo-agent
description: >-
  Permanent Technical SEO, Local SEO, GEO, and Content Architecture Agent for
  Muhammed Shafi's Next.js portfolio (https://shafi.zaynlo.com). Use for
  technical SEO audits, keyword mapping, blog content workflows, metadata &
  JSON-LD validation, competitor checks, Search Console analysis, internal
  linking, performance monitoring, and SEO regression verification.
---

# Portfolio SEO Agent Skill (`shafi.zaynlo.com`)

Permanent project runbook and workflow system for maintaining Technical SEO, Local SEO (Kerala: Pattambi, Malappuram, Palakkad), Generative Engine Optimization (GEO), Core Web Vitals, and conversion tracking across `https://shafi.zaynlo.com`.

## Core Ground Rules

1. **Source of Truth:** Always cross-check `src/data/portfolioData.ts`, `src/data/serviceLandingPages.ts`, `src/data/locationLandingPages.ts`, `src/lib/seo/config.ts`, and `src/lib/seo/schema.ts` before updating SEO reports.
2. **No Fabrication:** Never invent keyword search volumes, CPC, difficulty scores, rankings, client revenue metrics, fake branch offices, or unverified training availability. Mark unmeasured external telemetry as `Data unavailable` or `Pending live GSC`.
3. **Doorway & Cannibalisation Guardrails:** Preserve strict one-primary-URL-per-cluster ownership (`SEO-SITEWIDE-KEYWORD-OWNERSHIP.md`). Never create duplicate city-swap pages or publish thin category/tag archives.
4. **PII & Analytics Hygiene:** Reuse Phase 6A `trackEvent()` (`src/lib/analytics/events.ts`) without transmitting names, emails, phones, or message bodies.

---

## Automated Workflows

### 1. Technical SEO Audit
- Verify `src/app/robots.ts` allows `/`, `/_next/static/`, and search discovery bots while blocking `/api/` and keeping AI training bots separated.
- Verify `src/app/sitemap.ts` includes ONLY live, indexable `https://shafi.zaynlo.com` canonicals (zero `localhost`, zero drafts, zero deferred `404` slugs).
- Confirm `HTTP 404` on invalid `/services/[slug]`, `/locations/[slug]`, `/work/[slug]`, and `/blog/[slug]` routes (`dynamicParams = false` where static).

### 2. Metadata & Structured Data Validation
- Verify every route emits unique `<title>`, `meta[name="description"]`, self-referencing `link[rel="canonical"]`, OpenGraph, and Twitter Card tags via `buildPageMetadata()`.
- Verify JSON-LD `@graph` blocks parse cleanly (`Person`, `Organization`, `ProfessionalService`, `WebSite`, `Service`, `WebPage`, `BlogPosting`, `CreativeWork`, `BreadcrumbList`, `FAQPage`) and link via consistent `SCHEMA_IDS` without duplicate business entities.

### 3. Keyword Research & Content Development
- Import fresh metrics into `SEO-VALIDATED-KEYWORD-RESEARCH.csv` via Google Keyword Planner (`SEO-KEYWORD-PLANNER-IMPORT.csv`) or Google Search Console exports without overwriting existing verified fields.
- Draft new articles from `SEO-CONTENT-PUBLISHING-CALENDAR.md` inside `portfolioData.blogs` with Quick Answer boxes, comparison tables, FAQs, verified portfolio citations, and source URLs.

### 4. Internal Linking & Topical Authority
- Confirm zero orphan pages: every blog post links upward to `/services/*` and `/locations/*`, and every service/location page links back via `relatedBlogSlugs`.
- Confirm `src/app/llms.txt/route.ts` reflects current live URLs accurately.

### 5. Competitor & Search Console Review
- When live GSC access is available, inspect `Queries` ranking positions `4–20`, high-impression / low-CTR pages, and regional Kerala demand (`Pattambi`, `Malappuram`, `Perinthalmanna`, `Palakkad`) before proposing new pages.

### 6. Performance & Regression Testing
- Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` after every change.
- Start a local production build (`npm run start`) and verify with Chrome DevTools MCP (`lighthouse_audit` mobile + desktop, `performance_start_trace`, `overflowX <= 0`, zero console errors, `>= 44px` touch targets, immediate SSR `<h1>` visibility).

---

## Scheduled Review Cadence

- **Daily (5 min post-launch / campaign weeks):** Check contact form webhook/Resend delivery health, GA4 real-time `generate_lead` / `whatsapp_click` sanity, and uptime status.
- **Weekly (30 min):** Review Google Search Console `Indexing` warnings, `404` logs, and top emerging queries; verify no broken external portfolio links or console regressions after updates.
- **Monthly (90 min):** Export GSC 28-day query/page performance + CrUX Core Web Vitals field metrics; update `SEO-VALIDATED-KEYWORD-RESEARCH.csv`, refresh `1–2` queued articles from `SEO-CONTENT-PUBLISHING-CALENDAR.md`, and re-evaluate deferred routes (`/locations/perinthalmanna`, `/services/web-development-training`) only on verified evidence.
