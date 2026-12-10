# Keyword Cannibalisation & Intent Separation Audit

**Site:** `https://shafi.zaynlo.com`  
**Audit Date:** 2026-12-10  
**Policy:** Existing live pages are **never deleted**. Where overlap exists between current or proposed pages, this audit recommends **Differentiation**, **Expansion**, **Merging proposed drafts**, or **Deferral**.

---

## 1. Existing Indexable Pages — Overlap Audit

| Competing Pair | Overlapping Keywords / Signals | Risk Level | Root Cause | Resolution Verdict & Rule |
| :--- | :--- | :--- | :--- | :--- |
| **`/` vs `/services/full-stack-development`** | `Full Stack Web Developer in Kerala` vs `Full Stack Developer in Kerala`, `MERN Stack Developer in Kerala` | **High** | Both targets cover full-stack engineering cleanly. If both optimize for identical service headlines, Google may split impressions between `/` and `/services/full-stack-development`. | **Differentiate Intent Strictly:** Keep `/` focused on **Brand & Entity Overview (`Muhammed Shafi \| Full Stack Web Developer in Kerala`)** linking out to specialist services and portfolio proof; focus `/services/full-stack-development` strictly on **MERN Stack architecture, Node.js/Express REST APIs, MongoDB modeling, deliverables, timelines (`3–6 weeks`), and technical FAQs** (`Full Stack & MERN Developer in Kerala \| Custom Web Apps`). |
| **`/` vs `/services`** | `Full Stack Web Developer in Kerala`, `WordPress Developer in Kerala`, `Freelance Web Developer Kerala` | **Moderate** | Homepage lists top 3 services (`Full Stack`, `WordPress`, `UI/UX`) AND `/services` summarizes all 6 services. | **Retain & Differentiate:** Keep `/` anchored on brand entity (`Kerala Web Developer Hub`). Keep `/services` as the broad **Freelance Web Services Hub** (`Freelance Web Developer in Kerala`, `Responsive Website Design Kerala`, `Website Designer in Kerala`) routing equity to specialist child URLs (`/services/wordpress-development`, `/services/nextjs-development`, etc.). |
| **`/` vs `/contact`** | `Pattambi`, `Malappuram`, `Perinthalmanna`, `Palakkad` | **Low–Moderate** | Homepage metadata description mentions `Pattambi, Palakkad & Malappuram` while `/contact` targets `Pattambi & Malappuram` in `<title>`. | **Differentiate -> Hand Off to Location Hubs:** Shorten `/` meta description to focus on **Kerala** + services (`Pattambi, Kerala` in body/NAP only), keeping `/contact` purely **transactional** (`Hire a Website Developer in Kerala`) once `/locations/pattambi` and `/locations/malappuram` take over city-level informational/commercial intent. |
| **`/` vs `/about`** | `Muhammed Shafi Web Developer` | **Low** | Both pages represent Muhammed Shafi as an entity. | **Retain & Align:** `/` carries primary `WebSite` + hero pitch; `/about` carries `ProfilePage` JSON-LD + `Web Development Trainer Kerala` + Zaynlo agency & academic credentials. Never optimize `/about` for `"Hire Freelance Developer"`. |
| **`/work/[slug]` (28 projects)** | Derived template labels (`Features Implemented`, `Development Process`) across similar WordPress agency/retail sites | **Low–Moderate** | Phase 3 helper derives uniform capability bullets when project `techStack` is similar (`WordPress`, `Elementor`, `SEO`). | **Expand Unique Narrative:** Keep all 28 URLs intact; in future case-study refreshes, add 1–2 project-specific deliverables/client workflows per project (`caseStudy.overview` + custom gallery captions) so no two WordPress project pages look overly similar. |
| **3 Existing `/blog/[slug]` titles** | `React.js`, `Next.js`, `Performance` overlap lightly with `/services` | **Very Low** | Long (`76–81` char) `<title>` strings currently match broader keywords than necessary. | **Differentiate Titles:** Tighten `<title>` metadata (`<= 60` chars) around *how-to/informational* framing (`60fps Scroll Motion...`, `Reusable React, Next.js & Tailwind UI Systems`) and link upward to commercial `/services/...` pages. |

---

## 2. Proposed Service Landing Pages — Overlap Audit

| Proposed Overlap Pair | Risk Level | Evaluation | Final Action |
| :--- | :--- | :--- | :--- |
| **`/services/full-stack-development`** vs **`/services/web-application-development`** | **High** | Both describe custom React/Next.js + Node.js + Express + MongoDB web applications (`MERN Stack` = `Web Application Development`). Having two pages splits authority and forces thin duplicated deliverables. | **MERGE** `/services/web-application-development` into **`/services/full-stack-development`**. |
| **`/services/nextjs-development`** vs **`/services/reactjs-development`** vs **`/services/full-stack-development`** | **High** | Next.js *is* a React framework; React SPAs *are* the frontend of MERN full-stack builds. Three separate pages (`full-stack`, `nextjs`, `reactjs`) on a young domain will cannibalize `"React JS Developer in Kerala"` and `"Next JS Developer in Kerala"`. | **MERGE** `/services/reactjs-development` into **`/services/nextjs-development`** (React + Next.js frontend UI/UX/SSR) and reference React SPA dashboards on `/services/full-stack-development`. Revisit splitting `/services/reactjs-development` only if Search Console shows strong distinct impression divergence. |
| **`/services/wordpress-development`** vs **`/services/ecommerce-development`** | **Low–Moderate** | Both involve WordPress (`WooCommerce`), **but** commercial buyer intent differs clearly: brochure/corporate CMS (`Artline`, `Advozo`, `SRC`) vs online retail stores with cart/payment/WhatsApp ordering (`Toys Gram KSA`, `Ponnus Gold`, `Zarva`) + custom React/MongoDB e-commerce. | **CREATE BOTH, DIFFERENTIATE:** Keep `/services/wordpress-development` focused on corporate sites, Elementor/ACF, redesigns & maintenance; focus `/services/ecommerce-development` strictly on online stores (WooCommerce + React/MongoDB + Razorpay/WhatsApp checkout). |
| **`/services/seo`** vs **`Website Redesign Services`** & **`Website Maintenance`** | **Moderate** | Maintenance & redesign buyers overlap heavily with WordPress updates and Core Web Vitals / SEO audits. | **Do NOT create separate `/services/maintenance` or `/services/redesign` URLs:** House **WordPress Maintenance & Migration** on `/services/wordpress-development` and **SEO-Friendly Website Redesigns & Technical Audits** on `/services/seo`. |

---

## 3. Proposed Location Pages — Doorway Risk Audit

| Location Pair / URL | Risk Level | Evaluation | Final Action |
| :--- | :--- | :--- | :--- |
| **`/locations/malappuram`** vs **`/locations/perinthalmanna`** | **High** *(if launched simultaneously)* | Pattambi is ~20 km from Perinthalmanna (which lies inside Malappuram district). Two nearly identical city pages targeting the exact same WordPress/Next.js services risk doorway-page filtering. | **Launch `/locations/malappuram` first (P1).** Keep `/locations/perinthalmanna` **conditional/deferred (Month 2/3)**—create ONLY with genuinely unique healthcare/clinic & Perinthalmanna retail case proof (`Swasthya`, `Ponnus Gold`) OR consolidate Perinthalmanna cleanly inside `/locations/malappuram`. |
| **`/locations/pattambi`** vs **`/locations/palakkad`** | **Moderate** | Pattambi is a municipality inside Palakkad district. | **Differentiate Clearly:** Anchor `/locations/pattambi` (`679307`) as the **physical studio/meeting base** serving Pattambi–Shoranur–Ottapalam SMBs; position `/locations/palakkad` for broader **Palakkad district industrial, B2B export, educational & corporate builds** (`KP Sales`, `SRC`, institutions). |
| **`/locations/thrissur`**, **`/locations/calicut`**, **`/locations/kochi`** | **High Doorway Risk** | No physical offices in Kochi, Calicut, or Thrissur; Kochi & Calicut are heavily saturated by local Infopark/Cyberpark agencies & entrenched freelancers (`Inter Smart`, `AneizWeb`, `Arul M Joseph`, `Mentegoz`). | **DO NOT CREATE `/locations/kochi` now.** **DEFER** `/locations/thrissur` and `/locations/calicut` until organic demand, GSC data, and local case studies justify dedicated pages. Cover remote statewide availability honestly on `/contact` and `/about`. |

---

## 4. Proposed Blog Topics — Overlap Audit

| Potential Overlap | Resolution |
| :--- | :--- |
| *WordPress vs Next.js* vs *React.js vs Next.js* vs *How to Choose Tech Stack* | **Differentiate angles strictly:** (1) `WordPress vs Next.js` compares CMS vs custom framework for business marketing sites; (2) `React.js vs Next.js` explains SPA client rendering (dashboards) vs SSR/SSG (SEO); (3) `Choose Right Tech` maps e-commerce/CRM/brochure models across WordPress, WooCommerce, MERN & Next.js. |
| *Website Cost in Kerala* vs *Ongoing Domain/Hosting/Maintenance Cost* vs *Affordable Web Dev* | **Merge `Affordable Website Development Kerala`** into `Website Development Cost in Kerala` (explaining transparent freelance scope tiers); keep `Domain, Hosting, SSL & Maintenance` strictly focused on recurring annual ownership costs (`Hostinger`, SSL, renewals). |
| *How to Improve Performance & SEO* vs *60fps Scroll Motion* vs *Mobile Image Speed* | **Distinct scopes:** (1) `60fps Scroll Motion` (live) = Framer Motion & GPU animation; (2) `Improve Performance & SEO` = general technical audit/LCP/CLS/robots checklist; (3) `Mobile Image Optimization` = media compression (`WebP`/`AVIF`) & preloader pitfalls on 4G networks. |
| *GEO / AI Search & llms.txt* vs *Agentic Browsing & Accessibility Tree* | **Distinct scopes:** One covers AI search citations, `llms.txt` & crawler policy (`OAI-SearchBot` vs `GPTBot`); the other covers UI semantics (`<button>`, `aria`, Lighthouse accessibility tree) for screen readers and browser agents. |

---

## 5. Conflicting Title / H1 Patterns to Correct in Phase 3.2+
- Ensure **no two pages** use the exact same head phrase (`Web Developer in Kerala | ...`). Assign strict title formulas:
  - `/` -> `Muhammed Shafi | Full Stack Web Developer in Kerala`
  - `/services` -> `Freelance Web Development Services in Kerala | Shafi`
  - `/services/wordpress-development` -> `WordPress Developer in Kerala | Custom Themes & Maintenance`
  - `/services/nextjs-development` -> `Next.js & React.js Developer in Kerala | Fast SEO Web Apps`
  - `/services/full-stack-development` -> `Full Stack & MERN Developer in Kerala | Custom Web Apps`
  - `/services/ecommerce-development` -> `eCommerce & WooCommerce Developer in Kerala | Muhammed Shafi`
  - `/services/software-development` -> `Custom CRM & Business Software Development | Kerala`
  - `/services/seo` -> `SEO-Friendly Website Development & Technical SEO | Kerala`
  - `/services/web-development-training` -> `Web Development Trainer in Kerala | Practical Mentorship`
  - `/contact` -> `Hire a Website Developer in Pattambi & Kerala | Shafi`
