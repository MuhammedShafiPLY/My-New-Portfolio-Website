# Comprehensive Technical SEO, Local SEO & GEO Audit Report

**Site Audited:** `http://localhost:3000` (Next.js `16.5.1` App Router)  
**Brand / Entity:** Muhammed Shafi — Full Stack Web Developer | Web Development Trainer (Founder, Zaynlo Advertising Agency)  
**Primary Location:** Pattambi, Kerala, India – 679307  
**Audit Method:** Live browser inspection via Chrome DevTools MCP (`evaluate_script`, `list_console_messages`, `list_network_requests`, `lighthouse_audit` [desktop & mobile], `performance_start_trace`, `resize_page`) + static codebase review (`src/app/*`, `src/components/*`, `src/data/portfolioData.ts`, `next.config.mjs`).  
**Scope Notice:** No existing website files were modified. No keyword search volumes, Google SERP rankings, or unmeasured field metrics are assumed or fabricated.

---

## 1. Executive Summary & Observed Metrics

| Audit Dimension | Observed Status | Source |
| :--- | :--- | :--- |
| Public Page Routes (`/`, `/about`, `/work`, `/services`, `/contact`, `/work/advozo-digital`) | All returned HTTP `200` | Chrome DevTools `fetch` check |
| `/robots.txt` | **HTTP `404` (Missing)** | Chrome DevTools `fetch` check |
| `/sitemap.xml` | **HTTP `404` (Missing)** | Chrome DevTools `fetch` check |
| `/llms.txt` (GEO / AI discovery) | **HTTP `404` (Missing)** | Chrome DevTools `fetch` check |
| Canonical URLs (`<link rel="canonical">`) | **Missing on all routes (`null`)** | Chrome DevTools `evaluate_script` |
| Open Graph / Twitter Card tags | **0 tags across all routes** | Chrome DevTools `evaluate_script` |
| JSON-LD Structured Data | **0 schemas across all routes** | Chrome DevTools `evaluate_script` |
| Lighthouse Desktop (Snapshot Mode) | Accessibility `100`, Best Practices `100`, SEO `100`, **Agentic Browsing `0`** (1 failed audit: `agent-accessibility-tree`) | Chrome DevTools `lighthouse_audit` |
| Lighthouse Mobile (Snapshot Mode) | Accessibility `100`, Best Practices `100`, SEO `100`, **Agentic Browsing `0`** (1 failed audit: `agent-accessibility-tree`) | Chrome DevTools `lighthouse_audit` |
| Performance Trace (`http://localhost:3000/`) | **LCP: `1,639 ms`** (TTFB `200 ms`, Load delay `27 ms`, Load duration `11 ms`, **Render delay `1,401 ms`**), **CLS: `0.00`** | Chrome DevTools `performance_start_trace` |
| Mobile Horizontal Overflow (`502×732` / `390×844` window) | `overflowX: false` (`scrollWidth: 497 <= innerWidth: 502`) | Chrome DevTools `resize_page` + `evaluate_script` |
| Broken Images (`naturalWidth === 0`) | `0` across audited routes | Chrome DevTools `evaluate_script` |
| Console Errors on Page Render | `0` runtime JS errors (only 1 DevTools `[issue]` about lazy-loaded image dimensions, plus 404 logs when probing missing `/robots.txt`, `/sitemap.xml`, `/llms.txt`) | Chrome DevTools `list_console_messages` |

---

## 2. Existing SEO Implementation

### 2.1 Next.js Metadata Configuration
- **[`src/app/layout.tsx`](file:///d:/Portfolio%20website/src/app/layout.tsx):**
  - Sets `<html lang="en">`.
  - Exports root `metadata` with `title.default`, `title.template: "%s | Muhammed Shafi"`, `description` (`portfolioData.personal.heroSubheading`), and `icons` (`/Logo/icon.png`).
  - Loads `Plus_Jakarta_Sans`, `Inter`, and `JetBrains_Mono` via `next/font/google` with `display: "swap"`.
- **Static Route Metadata:**
  - [`src/app/page.tsx`](file:///d:/Portfolio%20website/src/app/page.tsx): No route-level `metadata` export (inherits root layout metadata).
  - [`src/app/about/page.tsx`](file:///d:/Portfolio%20website/src/app/about/page.tsx): Exports `title: "About"` and `description`.
  - [`src/app/work/page.tsx`](file:///d:/Portfolio%20website/src/app/work/page.tsx): Exports `title: "Work & Case Studies"` and `description`.
  - [`src/app/services/page.tsx`](file:///d:/Portfolio%20website/src/app/services/page.tsx): Exports `title: "Services & Process"` and `description`.
  - [`src/app/contact/page.tsx`](file:///d:/Portfolio%20website/src/app/contact/page.tsx): Exports `title: "Contact"` and `description`.
- **Dynamic Case Study Metadata:**
  - [`src/app/work/[slug]/page.tsx`](file:///d:/Portfolio%20website/src/app/work/%5Bslug%5D/page.tsx): Implements `generateStaticParams()` for all 28 projects and `generateMetadata()` returning `title` (`${project.title} — Case Study`) and `description` (`project.summary`).

### 2.2 Per-Route Live Inspection Snapshot (Chrome DevTools MCP)

| Route | HTTP | Title (Length) | Meta Description Length | Canonical | OG / Twitter | JSON-LD | Word Count |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/` | `200` | `Muhammed Shafi — Full Stack Web Developer \| Web Development Trainer` (`67` chars) | `185` chars | `null` | `0` | `0` | `917` |
| `/about` | `200` | `About \| Muhammed Shafi` (`22` chars) | `115` chars | `null` | `0` | `0` | `771` |
| `/work` | `200` | `Work & Case Studies \| Muhammed Shafi` (`36` chars) | `96` chars | `null` | `0` | `0` | `761` |
| `/services` | `200` | `Services & Process \| Muhammed Shafi` (`35` chars) | `103` chars | `null` | `0` | `0` | `362` |
| `/contact` | `200` | `Contact \| Muhammed Shafi` (`24` chars) | `114` chars | `null` | `0` | `0` | `141` |
| `/work/advozo-digital` | `200` | `Advozo Digital — Case Study \| Muhammed Shafi` (`44` chars) | `148` chars | `null` | `0` | `0` | `225` |

### 2.3 What Already Works Well
- All 6 audited page routes plus all 28 `/work/[slug]` static routes compile and serve HTTP `200` with SSR HTML containing the `<h1>` and primary body text (`hasH1InSSR: true`, `hasBodyTextInSSR: true`).
- Zero broken images (`naturalWidth === 0` count is `0`) and every `<img>` currently has a non-empty `alt` attribute.
- Zero horizontal overflow on desktop (`1440px`), default (`1036px`), and narrow mobile (`502px` / `scrollWidth: 497px`) viewports, and `CLS: 0.00`.
- External links audited on `/` include `rel="noopener noreferrer"` (`externalLinksMissingNoopener: []`).

---

## 3. Detailed Audit Findings by Category

### 3.1 Technical SEO & Google Indexability
- **Missing `sitemap.xml` (`404`):** Crawlers have no XML index of `/`, `/about`, `/work`, `/services`, `/contact`, and all 28 `/work/[slug]` URLs.
- **Missing `robots.txt` (`404`):** No crawl directives or `Sitemap:` pointer exist.
- **Missing `metadataBase` & Canonical URLs (`null` everywhere):** Without `metadataBase` and `alternates.canonical` in `layout.tsx` and route metadata, duplicate URL variations (`www` vs apex, trailing slashes, UTM/query strings) are not consolidated.
- **Fullscreen Preloader & `opacity: 0` in SSR HTML:** Inspecting the raw SSR payload of `/` showed `hasPreloaderInSSR: true` and `69` elements carrying `opacity: 0` initial inline styles from Framer Motion (`TransitionProvider.tsx`, `MaskedReveal.tsx`, `HomeClient.tsx`). While text is present in the HTML DOM, rendering a fullscreen `z-[100]` overlay + hiding content at `opacity: 0` until client hydration inflates LCP Render Delay (`1,401 ms`) and risks visual-completeness signals in headless rendering crawlers.
- **404 Page Metadata:** `src/app/not-found.tsx` does not explicitly declare `robots: { index: false, follow: false }` metadata.

### 3.2 On-Page SEO & Meta Titles / Descriptions
- **Homepage Title (`67` chars) & Description (`185` chars):** Both exceed typical SERP display lengths (~50–60 chars for titles, ~150–160 chars for descriptions), leading to truncation in search results and omitting core local/service terms (`Kerala`, `MERN Stack`, `WordPress`, `Zaynlo`).
- **Stale Route Descriptions:**
  - `/about` description still reads *"Background, journey timeline, and technical craft of Muhammed Shafi — creative web designer and front-end engineer."* (does not reflect Full Stack Web Developer, Web Development Trainer, Zaynlo Advertising Agency, Skillmate Digital Marketing Academy, or Pattambi, Kerala).
  - `/work` description (`96` chars) says *"Selected web design, front-end engineering, UI/UX, and motion design projects"* rather than summarizing the 28 MERN, WordPress, WooCommerce, corporate, and agency builds.
  - `/services` description (`103` chars) still references *"60fps motion services"* instead of the actual 6 services (`Full Stack Development`, `WordPress Development`, `UI/UX Implementation`, `Responsive Web Design`, `SEO Optimization`, `Backend API Integration`).
- **Thin Content on `/contact` (`141` words) & `/work/[slug]` (`225` words):** `/contact` has minimal descriptive text for search intent (services offered, service area in Kerala/India/remote, response SLA, consultation workflow). Moreover, the contact forms on `/` and `/contact` simulate submission with `setTimeout` instead of sending real inquiries.

### 3.3 Heading Hierarchy (Critical Structural Defect)
- **`MaskedLines` & `SectionHeader` Render `<div>` Instead of `<h2>`:**
  - Because [`MaskedLines`](file:///d:/Portfolio%20website/src/components/ui/MaskedReveal.tsx) renders `<div>` elements, [`SectionHeader`](file:///d:/Portfolio%20website/src/components/ui/MaskedReveal.tsx) produces **no semantic `<h2>` tag**.
  - **Homepage (`/`) observed hierarchy:**
    - `H1`: `Designing & Building Digital Experiences That Move.`
    - *(Missing `H2` on About Me)*
    - `H2`: `Tools & Technologies I work with`
    - *(Missing `H2` on Services -> jumps directly to `H3`: `Full Stack Development`, `WordPress Development`, `UI/UX Implementation`)*
    - *(Missing `H2` on Why Choose Us -> `H3` cards sit under Skills `H2`)*
    - `H2`: `Selected work & case studies.`
    - *(Missing `H2` on Blogs -> `H3` blog titles sit under Projects `H2`)*
    - *(Missing `H2` on FAQ & Testimonials & Get in Touch)*
    - `H2`: `Let's build something unforgettable.` (Footer)
  - **`/about` observed hierarchy:** `H1` -> skips `H2` completely and jumps directly to `H3: Professional Experience`, `H3: Selected Software & Web Systems`, `H3: Education`, `H3: Frontend, Backend & Database`, etc.
  - **`/work` observed hierarchy:** `H1: Work & Case Studies` -> skips `H2` completely and jumps directly to 28 `H3` project cards.
  - **`/services` observed hierarchy:** `H1` -> six `H2` service titles -> `H3: Discover` / `Design` / `Develop` / `Launch` sit under `H2: Backend API Integration` because the `"Four deliberate stages."` `SectionHeader` lacks an `<h2>`.

### 3.4 Image ALT Attributes & Media Optimization
- **Missing Explicit `width`/`height` on 9 Homepage `<img>` Tags & 28 `/work` Images:**
  - [`Navbar.tsx`](file:///d:/Portfolio%20website/src/components/layout/Navbar.tsx), [`Footer.tsx`](file:///d:/Portfolio%20website/src/components/layout/Footer.tsx), and [`ImagePlaceholder.tsx`](file:///d:/Portfolio%20website/src/components/ui/ImagePlaceholder.tsx) render raw `<img>` elements without `width` and `height` attributes (and Chrome DevTools flagged `[issue] Lazy-loaded images should have explicit dimensions`).
  - [`next.config.mjs`](file:///d:/Portfolio%20website/next.config.mjs) sets `images: { unoptimized: true }`, disabling Next.js automatic AVIF/WebP resizing and responsive `srcset` generation for large `1600×1000` project screenshots (e.g., `artlineconstructions.png` at ~920 KB, `zafronresto.png` at ~519 KB).
- **Generic `alt` Text:**
  - `ImagePlaceholder.tsx` sets `alt={`${project.title} preview`}` (e.g., `"Advozo Digital preview"`) and portrait uses `alt="Muhammed Shafi"`. Descriptive, natural `alt` text (e.g., `"Advozo Digital — WordPress marketing agency website developed by Muhammed Shafi"`) improves image search relevance and accessibility.

### 3.5 Internal & External Links
- **Client-Side Blog Modal (`#blogs`) Has No Indexable URLs:** Clicking any of the 3 blog cards on `/` opens a local React state modal rather than a crawlable `/blog/[slug]` route—search engines cannot index or deep-link to those articles.
- **28 Case Study Links Only Accessible via `/work` or Horizontal Scroll:** Ensure contextual internal links from `/services` -> relevant `/work/[slug]` case studies and from `/about` -> `/services` and `/work`.
- **Same-Page Anchor Links vs Route Links:** Works cleanly (`29` internal links on `/`, `4` external links with `rel="noopener noreferrer"`). On `/work/[slug]`, `Visit Live Project` links cleanly with `target="_blank" rel="noopener noreferrer"`.

### 3.6 Structured Data & JSON-LD Schema
- **Zero JSON-LD (`0` scripts across all routes):** No machine-readable entities are declared for:
  - `Person` (`Muhammed Shafi`, `jobTitle`, `worksFor` / `founder` of `Zaynlo Advertising Agency`, `alumniOf` `University of Calicut` & `Addon Career Platform Pvt. Ltd.`, `sameAs` GitHub/LinkedIn/Instagram/X, `knowsAbout` MERN/Next.js/WordPress/WooCommerce/SEO)
  - `WebSite` (site name, URL)
  - `ProfessionalService` / `LocalBusiness` (service area Pattambi, Kerala, India, telephone `+91 790 281 7585`, email `muhammedshafiply@gmail.com`)
  - `FAQPage` (for the 5 homepage FAQ items)
  - `CreativeWork` / `SoftwareApplication` + `BreadcrumbList` (on `/work/[slug]` case studies)
  - `Service` / `OfferCatalog` (on `/services`)

### 3.7 Mobile Responsiveness & Accessibility
- **No Horizontal Overflow:** `overflowX: false` at `502px` viewport (`scrollWidth: 497px`).
- **Small Tap Targets on Mobile (`16` elements `< 44px`):**
  - Navbar mobile menu button (`36×36 px`), `Muhammed Shafi Home` logo link (`96×32 px`), Footer navigation links (`20 px` height), Footer social links (`16 px` height), `VIEW ALL PROJECTS` (`38 px` height), and `Full Contact Page →` (`16 px` height) fall below the recommended `44×44 px` minimum touch target size.
- **Lighthouse `Agentic Browsing` Score = `0` (`agent-accessibility-tree` failure):**
  - Both Desktop and Mobile Lighthouse runs failed `agent-accessibility-tree` because the 3 blog cards on `/` use `<article role="button" tabindex="0">`, turning `<article>` landmarks containing `<h3>` and `<p>` into monolithic button nodes in Chrome's accessibility tree.

### 3.8 Website Performance (Chrome DevTools Trace)
- **Observed Trace Metrics (`http://localhost:3000/`):**
  - **TTFB:** `200 ms`
  - **Load delay:** `27 ms`
  - **Load duration:** `11 ms`
  - **Render delay:** **`1,401 ms`** (85.5% of total LCP!)
  - **LCP:** `1,639 ms`
  - **CLS:** `0.00`
- **Root Causes of `1,401 ms` Render Delay:**
  1. `TransitionProvider.tsx` mounts a fullscreen `z-[100]` preloader (`680 ms` hold + `550 ms` clip-path exit) that blocks visual paint of the hero above the fold.
  2. `HomeClient.tsx` initializes hero text and laptop mockup at `opacity: 0` until JS hydration and animation delay (`delay: 0.2–0.4s`).
  3. All 28 project screenshots and `hero-laptop.png` (`482 KB`) load unoptimized (`images: { unoptimized: true }` in `next.config.mjs`).
  4. `LegacyJavaScript` insight noted `10.5 kB` of polyfill/transpile overhead (`tsconfig.json` targets `ES2017`).

### 3.9 Local SEO (Pattambi, Kerala, India)
- **NAP Consistency:**
  - `Footer.tsx` omits address/location (`Pattambi, Kerala, India – 679307`) and phone number (`+91 790 281 7585`) sitewide.
  - Homepage `#get-in-touch` and `/about` show `Pattambi, Kerala, India – 679307`, while `/contact` does not display the physical location string or service-area statement (`Pattambi, Palakkad, Malappuram, Kerala, India & Remote Worldwide`).
- **Missing LocalBusiness / ProfessionalService Schema & Local Landing Copy:** No `PostalAddress`, `GeoCoordinates` / `areaServed`, or local service phrasing (`Web Developer in Pattambi, Kerala`, `WordPress & MERN Stack Developer in Kerala`) in page metadata or `H2` headings.

### 3.10 GEO (Generative Engine Optimization) & AI Search Readiness
- **Missing `/llms.txt` (`404`):** AI assistants and LLM crawlers have no concise markdown summary endpoint detailing Muhammed Shafi's bio, services, tech stack, 28 projects, contact info, and canonical URLs.
- **No `Person` / `FAQPage` / `Service` JSON-LD:** AI answer engines rely heavily on structured entities and clear `H2` -> `H3` Q&A / service blocks to extract verifiable facts.
- **Broken Agentic Accessibility Tree (`Agentic Browsing: 0`):** Flagged directly by Chrome Lighthouse (`<article role="button">` on blog cards).
- **No AI Crawler Guidance in `robots.txt`:** Explicit rules or clean allow directives for search and AI crawlers (`Googlebot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, etc., per user preference) are missing.

---

## 4. Prioritized Issues & Recommended Solutions

### Critical Priority (Blocks Indexing, Social Sharing & Semantic Structure)
1. **No `robots.txt` or `sitemap.xml` (`404`)**
   - *Solution:* Add `src/app/robots.ts` and `src/app/sitemap.ts` using Next.js 16 `MetadataRoute.Robots` and `MetadataRoute.Sitemap` covering `/`, `/about`, `/work`, `/services`, `/contact`, and all 28 `/work/[slug]` routes.
2. **No `metadataBase`, Canonical URLs, Open Graph, or Twitter Cards**
   - *Solution:* Configure `metadataBase` (using `NEXT_PUBLIC_SITE_URL` / canonical production domain), default `openGraph` & `twitter` cards, and `alternates.canonical` in `src/app/layout.tsx`, each static `page.tsx`, and `generateMetadata` in `src/app/work/[slug]/page.tsx`.
3. **Broken Heading Hierarchy (`MaskedLines` renders `<div>` instead of `<h2>`)**
   - *Solution:* Add an `as?: "div" | "h1" | "h2" | "h3" | "p"` prop (or semantic wrapper) to `MaskedLines` and `SectionHeader` so every section title renders as a proper `<h2>` (keeping `<h1>` strictly one per page). Fix `/about`, `/work`, `/services`, and `/` so headings strictly follow `H1 -> H2 -> H3 -> H4` without skipped levels.

### High Priority (Major Impact on Rich Results, GEO, Performance & Conversions)
4. **Zero JSON-LD Structured Data (`Person`, `LocalBusiness`/`ProfessionalService`, `FAQPage`, `CreativeWork`, `BreadcrumbList`)**
   - *Solution:* Add a reusable `JsonLd` server component rendering `Person` + `WebSite` + `ProfessionalService` globally in `layout.tsx`, `FAQPage` on `/`, `OfferCatalog`/`Service` on `/services`, and `CreativeWork` + `BreadcrumbList` on `/work/[slug]`.
5. **High LCP Render Delay (`1,401 ms`) from Preloader & Above-the-Fold `opacity: 0` Hydration**
   - *Solution:* Remove or skip blocking the hero above-the-fold with `initial-preloader` on initial SSR load, keep the hero `<h1>`, subheading, and primary laptop image immediately visible (`opacity: 1` on initial render, using subtle `y`/transform motion without hiding text at `opacity: 0`), and optimize large PNGs/images (`next/image` with WebP/AVIF enabled instead of `unoptimized: true` where hosting supports it, or pre-compressed WebP assets).
6. **Lighthouse Agentic Browsing Failure (`0/100` on `agent-accessibility-tree`)**
   - *Solution:* Replace `<article role="button" tabIndex={0}>` on the 3 blog cards in `HomeClient.tsx` with semantic `<article>` containers that use a dedicated `<button type="button">` (or link to `/blog/[slug]`) for the `"Read Article"` action so the accessibility tree remains valid.
7. **Stale & Overlong Route Metadata**
   - *Solution:* Tighten `/` title (`<= 60` chars) and description (`145–158` chars), and update `/about`, `/work`, `/services`, and `/contact` metadata descriptions to accurately reflect MERN Stack, WordPress/WooCommerce, Zaynlo Advertising Agency, Skillmate training, and Kerala/remote availability.

### Medium Priority (Local SEO, GEO, Image SEO & UX)
8. **Missing `/llms.txt` for AI Search & GEO Readiness**
   - *Solution:* Add `public/llms.txt` (or `src/app/llms.txt/route.ts`) summarizing Muhammed Shafi, core services, skills, featured projects, experience, education, and canonical page links in clean Markdown.
9. **Incomplete Local SEO Signals (NAP & Service Area Consistency)**
   - *Solution:* Add consistent Name, Address (`Pattambi, Kerala, India – 679307`), Phone (`+91 790 281 7585`), Email (`muhammedshafiply@gmail.com`), and service area copy (`Kerala, India & Remote Worldwide`) in `Footer.tsx` and `/contact`, aligned with `ProfessionalService` schema.
10. **Raw `<img>` Elements Missing Explicit `width`/`height` & Descriptive `alt` Text**
    - *Solution:* Replace `<img>` in `Navbar.tsx`, `Footer.tsx`, and `ImagePlaceholder.tsx` with `next/image` (with explicit `width`/`height` or `fill` + `sizes` and `loading="lazy"` on below-the-fold cards), and enrich `portfolioData.ts` image `alt` descriptions.
11. **Thin Copy on `/contact` (`141` words) & Mocked Contact Forms**
    - *Solution:* Add concise consultation expectations, service-area details, and FAQ/process cues on `/contact`, and wire both `/` and `/contact` forms to a real backend endpoint or email service (EmailJS / Resend / API route).
12. **Blog Articles Not Crawlable (Modal Only)**
    - *Solution:* Convert the 3 blog posts into static `/blog/[slug]` pages (with `generateMetadata`, `Article` JSON-LD, and internal links to services/projects) while keeping the 3-card preview on `/`.

### Low Priority (Polish & Progressive Enhancements)
13. **Mobile Tap Target Sizing (`< 44×44 px` on Navbar/Footer links)**
    - *Solution:* Increase vertical hit areas (`min-h-[44px]` / `py-2.5 px-2` or `h-11 w-11` on mobile menu button) for mobile navigation, footer links, and quick-action pills.
14. **Dynamic Open Graph Social Share Images (`opengraph-image.tsx`)**
    - *Solution:* Add `src/app/opengraph-image.tsx` (or a static `1200×630` `/public/og-image.png`) and per-project `og:image` using each project's `imageUrl`.
15. **Modern JS Target & `not-found.tsx` Robots Meta**
    - *Solution:* Update `tsconfig.json` `target` from `ES2017` to `ES2022` (reducing legacy polyfills) and ensure `not-found.tsx` includes `noindex` metadata.

---

## 5. Step-by-Step Implementation Plan

### Phase 1: Technical Foundation & Next.js Metadata (Immediate)
1. Confirm the canonical production domain (e.g., `https://muhammedshafik.com` or your active domain) and set `NEXT_PUBLIC_SITE_URL` + `metadataBase` in `src/app/layout.tsx`.
2. Create `src/app/robots.ts` (`Allow: /`, pointing to `${siteUrl}/sitemap.xml`).
3. Create `src/app/sitemap.ts` dynamically generating URLs for `/`, `/about`, `/work`, `/services`, `/contact`, and all 28 `/work/[slug]` pages from `portfolioData.projects`.
4. Add `alternates.canonical`, `openGraph`, and `twitter` metadata across `layout.tsx`, `page.tsx`, `about/page.tsx`, `work/page.tsx`, `services/page.tsx`, `contact/page.tsx`, and `work/[slug]/page.tsx`, tightening titles (`<= 60` chars) and descriptions (`145–158` chars).

### Phase 2: Semantic HTML, Accessibility & Schema (High Impact)
5. Refactor `MaskedLines` and `SectionHeader` in `src/components/ui/MaskedReveal.tsx` to render proper `<h2>` (or configurable `as` tag) so every section on `/`, `/about`, `/work`, and `/services` follows clean `H1 -> H2 -> H3 -> H4` hierarchy.
6. Fix the blog card semantics in `HomeClient.tsx` (remove `role="button"` from `<article>` and move interaction to a `<button>` / `<Link>`) and verify `Agentic Browsing` reaches `100` in Lighthouse.
7. Implement a `JsonLd` helper component and inject `Person`, `WebSite`, `ProfessionalService`, `FAQPage`, `Service`, and `CreativeWork` + `BreadcrumbList` schemas.

### Phase 3: Local SEO, GEO & Content Depth
8. Create `public/llms.txt` structured for AI search engines with bio, Zaynlo Advertising Agency details, services, skills, 28 projects, and contact info.
9. Add consistent NAP (`Pattambi, Kerala, India – 679307`, `+91 790 281 7585`, `muhammedshafiply@gmail.com`) in `Footer.tsx` and expand `/contact` copy + connect a real form handler.
10. Optionally promote the 3 homepage blog posts to indexable `/blog/[slug]` routes with `Article` schema.

### Phase 4: Performance, Images & Mobile Touch Polish
11. Eliminate above-the-fold LCP render delay (`1,401 ms`) by making the Hero `<h1>` and `hero-laptop.png` visible immediately on SSR without an opaque fullscreen preloader blocking initial paint.
12. Convert raw `<img>` tags in `Navbar.tsx`, `Footer.tsx`, and `ImagePlaceholder.tsx` to `next/image` with explicit dimensions, `sizes`, and descriptive `alt` attributes; convert oversized PNG project screenshots in `public/images/projects/` to compressed WebP/AVIF.
13. Increase mobile tap targets (`>= 44×44 px`) on mobile menu trigger, footer links, and pill buttons, then re-verify with Chrome DevTools MCP (`lighthouse_audit`, `performance_start_trace`, and `list_console_messages`).
