# 90-Day Prioritised SEO, GEO & Content Roadmap

**Domain:** `https://shafi.zaynlo.com`  
**Baseline State (End of Phase 3):** `37` canonical URLs declared in `sitemap.xml` and verified locally on `http://localhost:3000` (`/`, `/about`, `/services`, `/work`, `/blog`, `/contact`, 3 `/blog/[slug]`, 28 `/work/[slug]`), full JSON-LD entity graph, `/llms.txt`, and clean AI crawler separation in `robots.txt` (`Allow: /` with `Disallow: /api/`, keeping Next.js static assets crawlable). External live production accessibility (`https://shafi.zaynlo.com`) and Google-indexed URL count remain pending deployment and Google Search Console verification.  
**Execution Principle:** Sequence work by commercial impact, technical prerequisites (Phase 4 CWV + Search Console telemetry), and cannibalisation safety rather than fixed arbitrary posting quotas.

---

## Pre-Flight Prerequisite (Week 0–1): Production Deploy, Telemetry & Phase 4 Readiness
Before scaling new URLs, unlock real measurement and fix remaining speed bottlenecks from `SEO-AUDIT.md`:
1. Deploy the Phase 1–3 build to `https://shafi.zaynlo.com` and verify **Google Search Console** + **Bing Webmaster Tools**, submitting `https://shafi.zaynlo.com/sitemap.xml`.
2. Run **Google Rich Results Test** and **Schema.org Validator** on live production URLs (`/`, `/services`, `/work/advozo-digital`, `/blog/designing-60fps-scroll-motion`).
3. Verify/update **Google Business Profile** (if operating a physical consultancy point in Pattambi `679307`) and sync `sameAs` external profiles (LinkedIn, GitHub, Clutch/Upwork/directories where active).
4. Execute **Phase 4 Technical Performance Polish** (remove/bypass SSR hero preloader LCP delay `1,401 ms`, switch oversized PNG screenshots in `public/images/projects/` to compressed WebP/AVIF, replace raw `<img>` with sized `next/image`, fix `< 44px` mobile tap targets) so every new Phase 3.2/3.3 landing page inherits sub-second Core Web Vitals.

---

## Month 1 (Days 1–30): Highest-Priority Service Pages, Existing Page Tuning & Pattambi Local Hub

### Objectives
Capture immediate commercial intent (`Full Stack`, `WordPress`, `WooCommerce`, `Next.js`) and establish genuine Pattambi local authority while tightening existing metadata.

### Action Items
1. **Optimize Existing Metadata & Internal Anchor Polish (Zero URL changes):**
   - Tighten the 3 existing `/blog/[slug]` meta titles to `<= 60` chars (`SEO-PAGE-KEYWORD-MAPPING.md`).
   - Add an optional `RESEND_API_KEY` or `CONTACT_WEBHOOK_URL` in production hosting so `/api/contact` delivers email notifications automatically alongside WhatsApp handoff.
2. **Build P1 Core Service Landing Pages (4 URLs):**
   - `/services/wordpress-development` (`WordPress Developer in Kerala`, maintenance & redesign scope)
   - `/services/ecommerce-development` (`eCommerce Website Development Kerala`, WooCommerce + WhatsApp + MERN)
   - `/services/full-stack-development` (`Full Stack Web Developer in Kerala`, MERN + Node REST APIs; absorbing web-apps)
   - `/services/nextjs-development` (`Next JS Developer in Kerala`, React.js frontend engineering)
   - Wire each page cleanly from `/services`, `Navbar` dropdown or sub-navigation, `/work/[slug]` related services, and `sitemap.ts` + `llms.txt` + `Service`/`FAQPage` JSON-LD.
3. **Launch Anchor Local Page (1 URL):**
   - `/locations/pattambi` (`Website Developer in Pattambi`) — grounded in physical Pattambi `679307` base, nearby corridor towns, and real SMB workflows.
4. **Publish 2 High-Intent Buyer Comparison Blogs (P1):**
   - `/blog/website-development-cost-in-kerala`
   - `/blog/wordpress-vs-nextjs-for-business-websites`

---

## Month 2 (Days 31–60): Remaining Service Pillars, Regional Corridor Hubs & Case Study Depth

### Objectives
Expand B2B operational software and training visibility, launch validated neighboring district hubs (`/locations/malappuram`, `/locations/palakkad`), and deepen buyer-decision blog coverage.

### Action Items
1. **Build Remaining P2 Service Landing Pages (3 URLs):**
   - `/services/seo` (`SEO-Friendly Website Development` & Technical Audits/Redesigns)
   - `/services/software-development` (`CRM Software Development Kerala` & Custom Attendance/Automation Dashboards)
   - `/services/web-development-training` (`Web Development Trainer Kerala` — Skillmate Digital Marketing Academy proof)
2. **Build Regional District Location Hubs (2 URLs):**
   - `/locations/malappuram` (covering Malappuram, Kottakkal, Manjeri retail/agency/education ecosystem; transparently stating service from Pattambi corridor without claiming a fake local branch)
   - `/locations/palakkad` (covering Palakkad, Ottapalam & Shoranur industrial/institutional builds)
3. **Enrich Top Case Studies (Featured 7 + High-Demand Niches):**
   - Expand project-specific verified narrative & workflow notes on `advozo-digital`, `nyn-digital`, `artline-constructions`, `toysgram-ksa`, `ponnus-gold`, `src-chartered-accountants`, `swasthya-ayurvedic`, and `zafron-resto`; cross-link each to the newly created `/services/...` and `/locations/...` pages.
4. **Publish 4 Priority Decision & Tech Articles (P1/P2):**
   - `/blog/how-to-choose-a-web-developer-in-kerala`
   - `/blog/freelance-web-developer-vs-agency-kerala`
   - `/blog/nextjs-vs-reactjs-for-business-websites`
   - `/blog/ecommerce-website-development-kerala-businesses`

---

## Month 3 (Days 61–90): Telemetry-Driven Expansion, Topical Clusters & Authority Scaling

### Objectives
Review the first 60 days of real **Google Search Console** impressions/queries, conditionally expand only where data supports it, and build out supporting authority clusters.

### Action Items
1. **GSC Telemetry & Cannibalisation Review (Week 9):**
   - Inspect queries driving impressions to `/locations/malappuram` and `/locations/pattambi`:
     - **Condition A:** If Perinthalmanna healthcare/retail queries show strong distinct impression volume, launch `/locations/perinthalmanna` strictly differentiated around Perinthalmanna clinics, hospitals & retail WhatsApp commerce. Otherwise keep Perinthalmanna cleanly anchored inside `/locations/malappuram` and `/contact`.
     - **Condition B:** Evaluate whether `React.js` vs `Next.js` or `Thrissur`/`Calicut` queries show meaningful impression gaps warranting standalone pages; keep `/locations/kochi` unbuilt unless physical presence changes.
2. **Publish 4–6 Supporting Pillar Articles (Based on Observed Gaps):**
   - `/blog/why-small-businesses-need-a-professional-website`
   - `/blog/how-to-improve-website-performance-and-seo`
   - `/blog/custom-crm-software-for-agencies-smes-kerala`
   - `/blog/whatsapp-ordering-integration-woocommerce-kerala`
   - `/blog/local-seo-for-malappuram-palakkad-businesses`
   - `/blog/ai-search-geo-ready-business-websites`
3. **Internal Link & `/llms.txt` Refresh:**
   - Re-audit all internal links (`0` orphan pages, `0` 404s, `< 3` clicks deep from `/`).
   - Verify `/llms.txt` and `/sitemap.xml` dynamically expose every Month 1–3 URL.
4. **Off-Page Entity & Portfolio Credibility Verification:**
   - Ensure consistent NAP & portfolio links across GitHub, LinkedIn, Instagram, X, and verified Indian/global freelance profiles (e.g., Clutch, Google Business Profile) so `Person.sameAs` citations reinforce AI & organic search trust organically.
