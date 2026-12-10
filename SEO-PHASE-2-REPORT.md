# SEO Phase 2 Report — Semantic HTML, Structured Data & Accessibility Optimisation

**Production Domain:** `https://shafi.zaynlo.com`  
**Framework:** Next.js `16.5.1` (App Router)  
**Git Checkpoint:** Git is not configured in `d:\Portfolio website` (`git status` returned `fatal: not a git repository`), so no Git commit was created.

---

## 1. Executive Summary

Phase 2 resolved all heading-hierarchy skips across every public route, introduced a centralized, XSS-safe JSON-LD structured data system built on top of Phase 1's SEO configuration (`NEXT_PUBLIC_SITE_URL`), and fixed the accessibility-tree violations identified in `SEO-AUDIT.md`.

- **Heading Hierarchy:** Every public page (`/`, `/about`, `/services`, `/work`, `/contact`, and `/work/[slug]`) now has exactly one `<h1>` and zero skipped heading levels (`skippedLevels: []` verified via Chrome DevTools MCP).
- **Structured Data:** Added `@id`-linked JSON-LD graphs (`Person`, `Organization`, `ProfessionalService`, `WebSite`, `OfferCatalog`/`Service`, `WebPage`/`ProfilePage`/`CollectionPage`/`ContactPage`, `FAQPage`, `CreativeWork`, and `BreadcrumbList`) with `0` JSON parse errors, `0` duplicate `@id`s, `0` unresolved `@id` references, and `0` `localhost` leaks.
- **Accessibility & Agentic Browsing:** Fixed the `<article role="button">` violation on homepage blog cards and the prohibited `aria-label` on testimonial star `<div>`s, raising Lighthouse **Agentic Browsing** (`mode: "snapshot"`, desktop & mobile) from **`0` to `100`** (`34/34` passed audits, `0` failures) and **Accessibility** to **`100`**.
- **Bonus Technical Fix:** Removed the non-standard `Host:` line from `src/app/robots.ts` flagged by Lighthouse's `robots-txt` audit.

---

## 2. Completed Implementations

1. **Semantic HTML & Landmark Refactoring**
   - Refactored `MaskedLines` and `SectionHeader` in `src/components/ui/MaskedReveal.tsx` to accept semantic `as` props (`h1`, `h2`, `h3`, `p`, `div`) using phrasing `<span>` elements inside heading tags instead of `<div>` inside `<h1>`/`<h2>`.
   - Updated `HomeClient.tsx`, `AboutClient.tsx`, `WorkClient.tsx`, `ServicesClient.tsx`, `ContactClient.tsx`, and `CaseStudyClient.tsx` so every page has one `<h1>` and valid `H1 -> H2 -> H3 -> H4` hierarchy.
   - Replaced nested `<section>` inside `KineticMarquee.tsx` with `<div role="region" aria-label={...}>`.
   - Wrapped testimonial quotes in `<figure>`, `<blockquote>`, and `<figcaption>`, and wrapped FAQ accordion toggles in `<h3>` headings with `aria-controls` and `aria-labelledby`.
2. **Central JSON-LD Structured Data Architecture**
   - Organized `src/lib/seo/` (`config.ts`, `schema.ts`, `index.ts`) reusing the Phase 1 `SITE_URL` resolver without duplication, and added `src/components/seo/JsonLd.tsx` (escaping `<` as `\u003c` to prevent script injection).
3. **Entity, Local SEO & Route Schemas**
   - Implemented verified `Person` (`Muhammed Shafi`), distinct `Organization` (`Zaynlo Advertising Agency`), `ProfessionalService` (serving Kerala, Pattambi, Palakkad, Malappuram, Perinthalmanna, India, and Remote Worldwide), `WebSite`, `OfferCatalog`/`Service`, `FAQPage`, `ProfilePage`, `CollectionPage`/`ItemList`, `ContactPage`, `CreativeWork`, and `BreadcrumbList` schemas with consistent `@id` links.
4. **Accessibility & Agentic Browsing Fixes**
   - Removed `role="button"` and `tabIndex={0}` from `<article>` in `HomeClient.tsx` blog cards and introduced a dedicated keyboard-focusable `<button type="button">` (`Read Article` with `after:absolute after:inset-0` stretched click area and visible focus ring).
   - Added `role="dialog"`, `aria-modal="true"`, `aria-labelledby="blog-modal-title"`, and `Escape` key dismissal to the blog quick-read modal.
   - Added `role="img"` to testimonial star rating containers (`aria-label="5 out of 5 stars"`).
5. **Valid `robots.txt` Directives**
   - Removed non-standard `Host:` from `src/app/robots.ts` to comply with RFC 9309 / Lighthouse validation.

---

## 3. Modified & Created Files

### Newly Created Files
- [`src/lib/seo/config.ts`](file:///d:/Portfolio%20website/src/lib/seo/config.ts) — Central Phase 1 SEO config (`SITE_URL`, `absoluteUrl()`, `seoKeywords`, `buildPageMetadata()`).
- [`src/lib/seo/schema.ts`](file:///d:/Portfolio%20website/src/lib/seo/schema.ts) — Reusable type-safe JSON-LD builders and `@id` graph registry.
- [`src/lib/seo/index.ts`](file:///d:/Portfolio%20website/src/lib/seo/index.ts) — Barrel export for `@/lib/seo`.
- [`src/components/seo/JsonLd.tsx`](file:///d:/Portfolio%20website/src/components/seo/JsonLd.tsx) — XSS-safe App Router JSON-LD `<script>` renderer.
- [`SEO-PHASE-2-REPORT.md`](file:///d:/Portfolio%20website/SEO-PHASE-2-REPORT.md) — This Phase 2 report.

### Removed / Relocated File
- `src/lib/seo.ts` — Moved cleanly into `src/lib/seo/config.ts` (and re-exported from `src/lib/seo/index.ts`).

### Modified Files
- [`src/components/ui/MaskedReveal.tsx`](file:///d:/Portfolio%20website/src/components/ui/MaskedReveal.tsx)
- [`src/components/ui/KineticMarquee.tsx`](file:///d:/Portfolio%20website/src/components/ui/KineticMarquee.tsx)
- [`src/components/pages/HomeClient.tsx`](file:///d:/Portfolio%20website/src/components/pages/HomeClient.tsx)
- [`src/components/pages/AboutClient.tsx`](file:///d:/Portfolio%20website/src/components/pages/AboutClient.tsx)
- [`src/components/pages/WorkClient.tsx`](file:///d:/Portfolio%20website/src/components/pages/WorkClient.tsx)
- [`src/components/pages/ServicesClient.tsx`](file:///d:/Portfolio%20website/src/components/pages/ServicesClient.tsx)
- [`src/components/pages/ContactClient.tsx`](file:///d:/Portfolio%20website/src/components/pages/ContactClient.tsx)
- [`src/components/pages/CaseStudyClient.tsx`](file:///d:/Portfolio%20website/src/components/pages/CaseStudyClient.tsx)
- [`src/app/layout.tsx`](file:///d:/Portfolio%20website/src/app/layout.tsx)
- [`src/app/page.tsx`](file:///d:/Portfolio%20website/src/app/page.tsx)
- [`src/app/about/page.tsx`](file:///d:/Portfolio%20website/src/app/about/page.tsx)
- [`src/app/services/page.tsx`](file:///d:/Portfolio%20website/src/app/services/page.tsx)
- [`src/app/work/page.tsx`](file:///d:/Portfolio%20website/src/app/work/page.tsx)
- [`src/app/contact/page.tsx`](file:///d:/Portfolio%20website/src/app/contact/page.tsx)
- [`src/app/work/[slug]/page.tsx`](file:///d:/Portfolio%20website/src/app/work/%5Bslug%5D/page.tsx)
- [`src/app/robots.ts`](file:///d:/Portfolio%20website/src/app/robots.ts)

---

## 4. Before-and-After Heading Hierarchy

| Route | Before (Phase 1 / Audit) | After (Phase 2) | Skipped Levels |
| :--- | :--- | :--- | :--- |
| `/` | `H1` -> *(missing About `H2`)* -> `H2` Skills -> *(missing Services `H2`)* -> `H3` Services -> *(missing Why `H2`)* -> `H3` Why -> `H2` Projects -> `H3` Projects -> *(missing Blogs/FAQ/Testimonials/Contact `H2`s)* | `H1` -> `H2` About -> `H2` Stats -> `H2` Skills -> `H2` Services (`H3` cards) -> `H2` Why Choose Us (`H3` cards) -> `H2` Projects (`H3` cards) -> `H2` Clients -> `H2` Blogs (`H3` articles) -> `H2` FAQ (`H3` questions) -> `H2` Testimonials -> `H2` Get in Touch | **`0`** |
| `/about` | `H1` -> skipped `H2` -> `H3` Experience -> `H4` Roles -> `H3` Education -> `H4` Degrees | `H1` -> `H2` Summary -> `H2` Career & Education (`H3` Experience/Systems/Education -> `H4` items) -> `H2` Technical Stack (`H3` groups) | **`0`** |
| `/services` | `H1` -> 6 `H2` services -> *(missing Workflow `H2`)* -> `H3` steps | `H1` -> 6 `H2` services -> `H2` Workflow (`Four deliberate stages.`) -> `H3` Discover/Design/Develop/Launch | **`0`** |
| `/work` | `H1` -> skipped `H2` -> 28 `H3` project cards | `H1` -> `H2` (`Client Portfolio Projects`) -> 28 `H3` project cards | **`0`** |
| `/contact` | `H1` only in `<main>` | `H1` -> `H2` (`Availability & Direct Contact`) -> `H2` (`Project Inquiry Form`) | **`0`** |
| `/work/advozo-digital` | `H1` -> `H2` Challenge -> `H2` Solution -> `H3` Next Project | `H1` -> `H2` Context & Overview -> `H2` Friction to resolve -> `H2` Architectural execution -> `H2` Visual Plates -> `H2` Next Project | **`0`** |

---

## 5. Implemented Schema Types

- **`Person`** (`#person`): Verified identity, job title, URL, portrait, bio, contact details (`mailto:muhammedshafiply@gmail.com`, `+91 790 281 7585`), Pattambi/Kerala `PostalAddress`, `alumniOf` (`Addon Career Platform Pvt. Ltd.`, `University of Calicut`), `hasOccupation`, `founder`/`worksFor` -> `#zaynlo-agency`, `knowsAbout`, `knowsLanguage` (`Malayalam`, `English`, `Arabic`), and `sameAs` social profiles.
- **`Organization`** (`#zaynlo-agency`): Distinct entity for `Zaynlo Advertising Agency` linked via `founder: { "@id": "#person" }`.
- **`ProfessionalService`** (`#professional-service`): Freelance & web development service entity serving `Kerala`, `Pattambi`, `Palakkad`, `Malappuram`, `Perinthalmanna`, `India`, and `Remote Worldwide`, linked to `#person` and `#services-catalog`.
- **`WebSite`** (`#website`): Site identity, `en-IN` language, publisher & creator (`#person`).
- **`OfferCatalog` & `Service`** (`#services-catalog`): Six `Service` items generated from `portfolioData.services` (`Full Stack Development`, `WordPress Development`, `UI/UX Implementation`, `Responsive Web Design`, `SEO Optimization`, `Backend API Integration`), connected to `provider: { "@id": "#person" }`.
- **`WebPage` / `ProfilePage` / `CollectionPage` / `ContactPage`**: Route-specific page entities linked to `#website` and `#person`.
- **`FAQPage`**: 5 `Question`/`Answer` pairs matching the visible homepage FAQ accordion.
- **`CreativeWork`**: Case study schema on `/work/[slug]` with title, summary, production URL, screenshot image, creator (`#person`), category (`genre`), `techStack` keywords, verified `datePublished` year, and live URL (`sameAs`).
- **`BreadcrumbList`**: Hierarchical breadcrumbs on `/about`, `/services`, `/work`, `/contact`, and `/work/[slug]`.

---

## 6. Page-Wise Schema Distribution

| Route | Global Graph (`layout.tsx`) | Route-Specific Schema |
| :--- | :--- | :--- |
| `/` | `Person`, `Organization`, `ProfessionalService`, `WebSite`, `OfferCatalog` (`6 × Service`) | `WebPage`, `FAQPage` (`5 × Question`) |
| `/about` | Same shared global graph (`@id` references) | `ProfilePage`, `BreadcrumbList` (`Home → About`) |
| `/services` | Same shared global graph (`@id` references) | `WebPage` (`mainEntity: #services-catalog`), `BreadcrumbList` (`Home → Services`) |
| `/work` | Same shared global graph (`@id` references) | `CollectionPage`, `ItemList` (`28` items), `BreadcrumbList` (`Home → Work`) |
| `/contact` | Same shared global graph (`@id` references) | `ContactPage`, `BreadcrumbList` (`Home → Contact`) |
| `/work/[slug]` | Same shared global graph (`@id` references) | `WebPage`, `CreativeWork`, `BreadcrumbList` (`Home → Work → Project`) |

---

## 7. Structured Data Validation Results

Verified in live browser DOM via **Chrome DevTools MCP** across `/`, `/about`, `/services`, `/work`, `/contact`, and `/work/advozo-digital`:
- **JSON-LD syntax parse errors:** `0` across all 6 tested routes.
- **Duplicate `@id` definitions:** `0` across all 6 tested routes.
- **Unresolved `@id` references:** `0` across all 6 tested routes.
- **`localhost` URLs in JSON-LD:** `false` (all `@id`, `url`, `image`, and `item` fields resolve under `https://shafi.zaynlo.com`).
- **Google Rich Results Test & Schema.org Validator Note:** External validation tools (`validator.schema.org` and Google Rich Results Test) require a publicly reachable deployment at `https://shafi.zaynlo.com` and cannot crawl `http://localhost:3000`. Additionally, Google Search limits `FAQPage` rich results primarily to authoritative government and health sites, so valid `FAQPage` JSON-LD improves entity/GEO parsing without guaranteeing FAQ rich snippets in Google SERPs.

---

## 8. Before-and-After Accessibility Results

- **Before (`SEO-AUDIT.md`):**
  - Lighthouse Snapshot Accessibility: `100` (Desktop & Mobile), though `<article role="button">` failed `agent-accessibility-tree` and FAQ buttons lacked semantic `<h3>` wrappers and `aria-controls`.
- **After (Phase 2 — Verified via Chrome DevTools MCP Lighthouse `mode: "snapshot"`):**
  - **Desktop Accessibility:** **`100`** (`0` failed audits; `aria-prohibited-attr` resolved by adding `role="img"` to testimonial star groups).
  - **Mobile Accessibility:** **`100`** (`0` failed audits).
  - **Keyboard & Interaction Check (`evaluate_script`):** Blog `Read Article` button opens `[role="dialog"][aria-modal="true"]` cleanly, `Escape` closes the modal, and FAQ triggers toggle `aria-expanded` cleanly.
  - **Console Errors:** `0` runtime JS errors across audited routes (only 1 pre-existing DevTools image-dimension `[issue]` deferred to Phase 4).

---

## 9. Before-and-After Agentic Browsing Results

| Audit Metric | Before (`SEO-AUDIT.md`, Snapshot) | After (Phase 2, Snapshot) |
| :--- | :--- | :--- |
| Desktop Agentic Browsing | `0` (`agent-accessibility-tree` failed on `<article role="button">`) | **`100`** (`34/34` passed, `0` failed) |
| Mobile Agentic Browsing | `0` (`agent-accessibility-tree` failed on `<article role="button">`) | **`100`** (`34/34` passed, `0` failed) |
| Desktop SEO (Snapshot) | `100` *(later `83` mid-phase due to `Host:` in `robots.txt`)* | **`100`** (`Host:` removed; valid RFC 9309 `robots.txt`) |
| Mobile SEO (Snapshot) | `100` | **`100`** |

*(Note: Lighthouse `mode: "snapshot"` audits the current rendered DOM; `llms-txt` and `ard-schema` audits only trigger during `navigation` mode or dedicated file checks and remain out of scope until Phase 3.)*

---

## 10. Build and Lint Results

- **`npm run lint`:** Passed (`0` errors, `0` warnings).
- **`npx tsc --noEmit`:** Passed (`0` TypeScript errors).
- **`npm run build`:** Passed (`37/37` static routes compiled, including `/robots.txt`, `/sitemap.xml`, `/_not-found`, `/`, `/about`, `/services`, `/work`, `/contact`, and all `28` `/work/[slug]` SSG pages).

---

## 11. Remaining SEO Issues (Phases 3–4 Scope)

- **GEO / AI Discovery (`/llms.txt`):** Returns `404` (deferred to Phase 3).
- **Sitewide Local NAP & Contact Form Delivery:** Footer still omits Pattambi, Kerala address and phone number, `/contact` copy is brief (`141` words), and contact forms remain client-side simulated (Phase 3).
- **Crawlable Blog URLs:** Homepage 3 blog posts open in a modal without dedicated `/blog/[slug]` pages (Phase 3).
- **Performance & Media Optimization:** Fullscreen preloader + initial `opacity: 0` animations contribute to LCP Render Delay (`1,401 ms` measured in audit), `next.config.mjs` has `images: { unoptimized: true }`, raw `<img>` tags in `Navbar.tsx`, `Footer.tsx`, and `ImagePlaceholder.tsx` lack explicit `width`/`height`, and some mobile tap targets are `< 44×44 px` (Phase 4).

---

## 12. Recommendations for Phase 3

1. Create `public/llms.txt` (and optionally `/.well-known/ard.json` if targeting ARD discovery) summarizing Muhammed Shafi, Zaynlo Advertising Agency, services, 28 projects, skills, and canonical URLs.
2. Add consistent NAP (`Pattambi, Kerala, India – 679307`, `+91 790 281 7585`, `muhammedshafiply@gmail.com`) in `Footer.tsx` and expand `/contact` service-area copy + connect a real inquiry handler.
3. Promote the 3 homepage blog posts into static `/blog/[slug]` pages with `Article` JSON-LD and internal links to `/services` and `/work/[slug]`.
4. After deploying to `https://shafi.zaynlo.com`, run Google Rich Results Test and Schema.org Validator against the live production URLs and submit `https://shafi.zaynlo.com/sitemap.xml` in Google Search Console.
