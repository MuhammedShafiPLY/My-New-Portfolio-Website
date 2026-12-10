# Production Verification & Keyword Telemetry Checklist

**Production Domain:** `https://shafi.zaynlo.com`  
**Prepared:** `2026-12-10` (Phase 3.1.1)  
**Purpose:** Separate local `http://localhost:3000` build verification from live production verification, Google indexing checks, and Google Keyword Planner telemetry setup.

---

## 1. Status Distinction (Localhold vs Sitemap vs Production vs Google Index)

| Stage / State | Verified Count / Status | Verification Method |
| :--- | :--- | :--- |
| **Locally Accessible Build (`http://localhost:3000`)** | `43` Next.js compiled routes (`36` static/SSG pages + `/_not-found` + `/robots.txt` + `/sitemap.xml` + `/llms.txt` + dynamic `/api/contact`) | Local `npm run build` + Chrome DevTools MCP |
| **Declared in `/sitemap.xml`** | `37` canonical URLs (`/`, `/about`, `/services`, `/work`, `/blog`, `/contact`, `3` `/blog/[slug]`, `28` `/work/[slug]`) | Local XML DOM audit on `http://localhost:3000/sitemap.xml` |
| **Live Production URLs (`https://shafi.zaynlo.com`)** | **Pending live deployment verification** | Run external HTTPS checks after deployment |
| **Google-Indexed Pages (`site:shafi.zaynlo.com`)** | **Unverified / Pending** *(0 assumed until GSC verifies)* | Verify in Google Search Console after deployment |

---

## 2. Production Deployment & Technical Verification Requirements

After deploying to `https://shafi.zaynlo.com`, verify every item below against live production URLs:

### A. Domain, HTTPS, Environment & Contact Form
- [ ] Confirm `NEXT_PUBLIC_SITE_URL=https://shafi.zaynlo.com` is set in production hosting environment variables (never `localhost`).
- [ ] Confirm `https://www.shafi.zaynlo.com` (if configured) redirects cleanly (`301`) to apex `https://shafi.zaynlo.com`, with HTTPS valid and mixed content `0`.
- [ ] Configure server mail/webhook credentials in production secrets if automated email delivery is desired on `/api/contact`:
  - Option 1: Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in hosting secrets.
  - Option 2: Set `CONTACT_WEBHOOK_URL` (e.g., Formspree / custom CRM endpoint).
  - *Never commit `.env`, `.env.local`, or API keys to Git.*

### B. Crawler Accessibility (`/robots.txt`, `/sitemap.xml`, `/llms.txt`)
- [ ] Fetch `https://shafi.zaynlo.com/robots.txt` and verify:
  - `Allow: /` and `Disallow: /api/` ONLY (do **not** block `/_next/static/` JS, CSS, or `/_next/image`).
  - Search crawlers (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`) are allowed; training bots (`GPTBot`, `ClaudeBot`, `Google-Extended`) are disallowed.
  - `Sitemap: https://shafi.zaynlo.com/sitemap.xml` is present with zero `Host:` non-standard directive.
- [ ] Fetch `https://shafi.zaynlo.com/sitemap.xml` and confirm HTTP `200`, `Content-Type: application/xml`, and `37` valid `https://shafi.zaynlo.com/...` URLs.
- [ ] Fetch `https://shafi.zaynlo.com/llms.txt` and confirm HTTP `200` and `text/plain` formatting with zero `localhost` references.
- [ ] Verify invalid routes (e.g., `/nonexistent-test-url` and `/work/invalid-slug-check`) return HTTP `404` with `noindex`.

### C. Google Search Console & Bing Webmaster Tools
- [ ] Add & verify `https://shafi.zaynlo.com` as a Domain or URL-prefix property in **Google Search Console** (DNS TXT record recommended).
- [ ] Submit `https://shafi.zaynlo.com/sitemap.xml` in GSC -> *Sitemaps*.
- [ ] Run **URL Inspection** -> *Test Live URL* on `/`, `/about`, `/services`, `/work`, `/blog`, `/contact`, `/blog/designing-60fps-scroll-motion`, and `/work/advozo-digital` to confirm Googlebot renders SSR HTML, CSS, JS (`/ _next/static/`), canonical URLs, and JSON-LD without blocked resources.
- [ ] Set up **Bing Webmaster Tools** (quick import from GSC) to support Microsoft Copilot / Bing organic indexing.

### D. Structured Data Validation (Live Production URLs)
- [ ] Test `/`, `/about`, `/services`, `/work`, `/blog/designing-60fps-scroll-motion`, `/work/advozo-digital`, and `/contact` in **Schema.org Validator** (`https://validator.schema.org/`).
- [ ] Test those same URLs in **Google Rich Results Test** (`https://search.google.com/test/rich-results`):
  - Note: Distinguish valid Schema.org syntax (`Person`, `Organization`, `ProfessionalService`, `BlogPosting`, `CreativeWork`, `BreadcrumbList`, `FAQPage`) from Google Rich Result eligibility (e.g., Google restricts `FAQPage` rich snippets mainly to government/health authority sites even when schema is 100% valid).

### E. Off-Page Entity & Local Verification
- [ ] Verify or claim **Google Business Profile** for `Pattambi, Kerala – 679307` only if operating an eligible physical consultation/business address complying with Google's storefront/service-area rules (do not invent fake branch offices).
- [ ] Confirm `sameAs` links in `src/data/portfolioData.ts` (`GitHub`, `LinkedIn`, `Instagram`, `X`) resolve cleanly and link back to `https://shafi.zaynlo.com`.

---

## 3. Connecting Google Keyword Planner & Real Keyword Sources

Because automated Keyword Planner / Ahrefs / Semrush APIs were unavailable during Phase 3.1/3.1.1, **Monthly Search Volume**, **Keyword Difficulty**, and **CPC** in `SEO-MASTER-KEYWORD-RESEARCH.csv` are honestly marked `Data unavailable`. Follow these steps to hydrate real measured data:

### Step-by-Step: Google Keyword Planner (Free via Google Ads)
1. **Create/Open a Google Ads Account (Without Running Ads):**
   - Go to `https://ads.google.com/` and sign in with your Google account.
   - Choose **"Switch to Expert Mode"** (or skip guided campaign setup) and click **"Create an account without a campaign"** so no billing or ad spend is required.
2. **Open Keyword Planner:**
   - Navigate to **Tools (wrench icon) -> Planning -> Keyword Planner**.
   - Select **"Get search volume and forecasts"**.
3. **Import `SEO-KEYWORD-PLANNER-IMPORT.csv`:**
   - Upload [`SEO-KEYWORD-PLANNER-IMPORT.csv`](file:///d:/Portfolio%20website/SEO-KEYWORD-PLANNER-IMPORT.csv) (`82` clean keywords under the single `Keyword` column header) or paste the 82 lines directly.
4. **Set Exact Geographic & Language Targeting:**
   - Set **Locations** to **Kerala, India** (first pass for local volume) and run a second comparison pass with **India** + **United Arab Emirates / Saudi Arabia** (for GCC/remote work like `Toys Gram KSA` / `Girafics`).
   - Set **Language** to **English**.
   - Set Date Range to **Last 12 months** to avoid seasonal distortion.
5. **Export & Populate Real Numbers:**
   - Download **Historical Metrics** CSV from Google Keyword Planner (`Avg. monthly searches`, `Competition`, `Top of page bid (low/high range)`).
   - Update [`SEO-MASTER-KEYWORD-RESEARCH.csv`](file:///d:/Portfolio%20website/SEO-MASTER-KEYWORD-RESEARCH.csv) changing `Data source` to `Google Keyword Planner (Kerala, India)` and replacing `Data unavailable` ONLY with exported ranges/values.

### Complementary Free Measured Data Sources (No Subscription Needed)
- **Google Search Console (`Performance -> Search Results`):** After 30–60 days live, export exact impressions, clicks, average CTR, and query positions to replace guesswork before Month 3 decisions.
- **Google Trends (`https://trends.google.com/`):** Compare relative seasonality in India/Kerala (e.g., `Next.js` vs `WordPress` vs `MERN Stack`).
- **Bing Webmaster Tools -> Keyword Research:** Provides free search volume estimates and related query suggestions once your site is verified.
