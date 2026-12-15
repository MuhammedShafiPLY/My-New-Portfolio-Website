import type { ResumeProjectHighlight } from "./portfolioData";

export interface ServiceOfferingItem {
  title: string;
  description: string;
}

export interface ServiceBenefitItem {
  title: string;
  detail: string;
}

export interface ServiceFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ServiceProcessItem {
  step: string;
  title: string;
  description: string;
}

export interface ServiceComparisonRow {
  option: string;
  bestFor: string;
  strengths: string;
  consideration: string;
}

export interface ServiceLandingPageData {
  slug:
    | "wordpress-development"
    | "ecommerce-development"
    | "full-stack-development"
    | "nextjs-development"
    | "seo"
    | "software-development";
  shortLabel: string;
  eyebrow: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  heroSummary: string;
  primaryKeyword: string;
  supportingKeywords: string[];
  contactServiceOption: string;
  ctaButtonLabel?: string;
  timeline: string;
  directAnswerTitle: string;
  directAnswerText: string;
  problemsAddressed: ServiceOfferingItem[];
  offerings: ServiceOfferingItem[];
  benefits: ServiceBenefitItem[];
  comparisonHeading?: string;
  comparisonRows?: ServiceComparisonRow[];
  technologies: string[];
  featuredProjectSlugs: string[];
  resumeSystemIds?: ResumeProjectHighlight["id"][];
  whyChoosePoints: ServiceBenefitItem[];
  processSteps: ServiceProcessItem[];
  pricingGuidance: {
    heading: string;
    summary: string;
    scopeFactors: string[];
  };
  serviceAreas: string[];
  faqs: ServiceFaqItem[];
  relatedServiceSlugs: ServiceLandingPageData["slug"][];
  relatedBlogSlugs: string[];
  ctaHeading: string;
  ctaDescription: string;
  whatsappPrefill: string;
}

export const SERVICE_AREA_LIST = [
  "Pattambi (Home Base · 679307)",
  "Malappuram",
  "Perinthalmanna",
  "Palakkad",
  "Across Kerala",
  "India",
  "Remote Clients Worldwide",
];

export const serviceLandingPages: ServiceLandingPageData[] = [
  // ===========================================================================
  // 1. WORDPRESS DEVELOPMENT
  // ===========================================================================
  {
    slug: "wordpress-development",
    shortLabel: "WordPress Development",
    eyebrow: "WordPress & CMS Solutions",
    seoTitle: "WordPress Developer in Kerala | Muhammed Shafi",
    metaDescription:
      "Hire an experienced WordPress developer in Kerala for custom websites, Elementor & ACF builds, speed tuning, migration, technical SEO & maintenance.",
    h1: "Professional WordPress Developer in Kerala",
    heroSummary:
      "I design and engineer fast, conversion-ready WordPress websites for businesses, digital agencies, healthcare clinics, and corporate teams across Kerala—combining clean Elementor/ACF architecture with practical speed optimization.",
    primaryKeyword: "WordPress Developer in Kerala",
    supportingKeywords: [
      "Freelance WordPress Developer Kerala",
      "Hire WordPress Developer in Kerala",
      "Custom WordPress Development Kerala",
      "Elementor Website Developer",
      "WooCommerce Developer Kerala",
      "WordPress Website Redesign",
      "WordPress Website Maintenance",
    ],
    contactServiceOption: "WordPress Development",
    timeline: "1 – 3 Weeks",
    directAnswerTitle: "What makes a custom WordPress build commercially reliable?",
    directAnswerText:
      "Instead of installing heavy multi-purpose themes packed with unused scripts, I build clean WordPress websites using structured Elementor templates, Advanced Custom Fields (ACF) where dynamic content types are needed, compressed media, Hostinger/SSL hardening, and crawlable semantic headings so teams can edit pages confidently without breaking layout or speed.",
    problemsAddressed: [
      {
        title: "Slow, plugin-bloated templates that lose mobile visitors",
        description:
          "Many off-the-shelf WordPress themes bundle dozens of heavy sliders and unoptimized images, creating slow mobile loading over Indian 4G networks.",
      },
      {
        title: "Fragile layouts marketing teams are afraid to edit",
        description:
          "Without structured sections or ACF custom fields, routine text and portfolio updates often break mobile spacing or require calling a developer.",
      },
      {
        title: "Outdated corporate sites with weak enquiry flows",
        description:
          "Brochure websites without clear service paths, WhatsApp touchpoints, or local SEO headings rarely turn Google searches into real client enquiries.",
      },
      {
        title: "Broken URLs & downtime during redesign or hosting moves",
        description:
          "Unplanned redesigns or Hostinger migrations frequently drop SSL certificates or break existing page links when redirect hygiene is ignored.",
      },
    ],
    offerings: [
      {
        title: "Custom WordPress & Business Websites",
        description:
          "Tailored corporate, agency, hospitality, education, and clinic websites structured cleanly around your exact services and customer journey.",
      },
      {
        title: "Elementor Development & Modular Layouts",
        description:
          "Pixel-accurate custom Elementor containers without bloated add-on packs—giving founders and content teams safe drag-and-drop editing.",
      },
      {
        title: "ACF Integration & Structured Post Types",
        description:
          "Clean Advanced Custom Fields schemas for projects, team profiles, course catalogs, and property listings that keep data cleanly separated from design.",
      },
      {
        title: "WordPress Website Redesign",
        description:
          "Modernizing legacy sites with crisp editorial typography, responsive mobile grids, stronger conversion CTAs, and preserved URLs.",
      },
      {
        title: "Website Migration, Hostinger & SSL Setup",
        description:
          "Careful domain transfers, staging checks, SSL configuration, and zero-surprise DNS cutovers honed through real maintenance experience at BASSYS Technologies.",
      },
      {
        title: "Technical SEO, Speed & Ongoing Maintenance",
        description:
          "Image WebP compression, caching setup, clean H1–H3 structure, plugin updates, security checks, and responsive troubleshooting.",
      },
    ],
    benefits: [
      {
        title: "Non-Technical Content Ownership",
        detail:
          "Publish case studies, update team photos, and adjust service copy directly in WordPress without waiting on developer retainers.",
      },
      {
        title: "Fast Mobile Page Rendering",
        detail:
          "Lean Elementor DOM hierarchy, properly sized WebP images, and trimmed stylesheets keep pages snappy on everyday mobile connections.",
      },
      {
        title: "Search & Local SEO Foundations",
        detail:
          "Clean semantic headings, descriptive ALT attributes, canonical readiness, and local Kerala service signals built into every page template.",
      },
      {
        title: "Seamless Upgrade Path to WooCommerce",
        detail:
          "Start with a business flagship today and add product catalogs or WhatsApp eCommerce workflows cleanly when sales demand grows.",
      },
    ],
    technologies: [
      "WordPress",
      "Elementor",
      "ACF",
      "WooCommerce",
      "Hostinger",
      "Technical SEO",
      "SSL & Security",
      "Website Migration",
    ],
    featuredProjectSlugs: [
      "advozo-digital",
      "nyn-digital",
      "artline-constructions",
      "src-chartered-accountants",
      "apacs-capital",
      "bassys-technologies",
    ],
    whyChoosePoints: [
      {
        title: "26+ Verified WordPress Deployments",
        detail:
          "Real live builds across Kerala agencies (Advozo, NYN, Bassys), builders (Artline), corporate finance (SRC, APACS), healthcare (Swasthya), and GCC brands.",
      },
      {
        title: "Former BASSYS Web Developer Experience",
        detail:
          "Hands-on track record handling theme customization, plugin debugging, hosting migration, and production maintenance for live client domains.",
      },
      {
        title: "Trainer Clarity & Zero Lock-In",
        detail:
          "As a Web Development Trainer, I hand over organized dashboards and practical walkthroughs so your team owns your domain, hosting, and content outright.",
      },
      {
        title: "Direct Pattambi & Kerala Collaboration",
        detail:
          "Work 1-on-1 without agency middlemen—available for direct consultations around Pattambi, Perinthalmanna, Malappuram, Palakkad, and remotely across India and GCC.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Audit & Information Architecture",
        description:
          "Map your core services, target Kerala or remote audience, existing URLs (if redesigning), and conversion goals into a clean sitemap.",
      },
      {
        step: "02",
        title: "UI Layout & Elementor/ACF Blueprint",
        description:
          "Design responsive section wireframes and define custom ACF fields so every service card, gallery, and CTA stays consistent.",
      },
      {
        step: "03",
        title: "WordPress Build & Speed Optimization",
        description:
          "Implement clean templates, responsive mobile menus, WebP media optimization, Yoast/RankMath-ready headings, and enquiry/WhatsApp forms.",
      },
      {
        step: "04",
        title: "Staging QA, Migration & Handover",
        description:
          "Verify forms, SSL, redirects, and mobile touch targets before launching on Hostinger/cloud hosting with a practical editing walkthrough.",
      },
    ],
    pricingGuidance: {
      heading: "Transparent Scope & Consultation Approach",
      summary:
        "WordPress project quotes depend on page count, custom ACF data models, migration/redesign complexity, and whether WooCommerce or multilingual content is required—rather than locked one-size-fits-all templates.",
      scopeFactors: [
        "Focused corporate or portfolio WordPress website (typically 1–2 weeks depending on copy/media readiness)",
        "Multi-service agency, builder, or academy build with custom ACF templates & speed tuning (typically 2–3 weeks)",
        "Existing WordPress redesign, Hostinger migration, or recurring maintenance & troubleshooting retainers",
      ],
    },
    serviceAreas: SERVICE_AREA_LIST,
    faqs: [
      {
        id: "wp-faq-1",
        question: "How much does a custom WordPress website cost in Kerala?",
        answer:
          "Cost depends on scope rather than arbitrary flat packages—a concise 5-page service site takes less engineering than a 20-page corporate portal with custom ACF directories, redesign redirects, or WooCommerce. After a brief 15-minute scope review, you receive a clear milestone breakdown covering design, build, and launch.",
      },
      {
        id: "wp-faq-2",
        question: "How long does WordPress development usually take?",
        answer:
          "Most custom WordPress business websites launch within 1 to 3 weeks once brand copy and photos are ready. Larger corporate redesigns or WooCommerce storefronts generally take 2 to 5 weeks including mobile QA and speed tuning.",
      },
      {
        id: "wp-faq-3",
        question: "Do I own my domain, Hostinger hosting, and WordPress admin access?",
        answer:
          "Yes, 100%. Every domain and hosting account (such as Hostinger or cloud VPS) is set up under your credentials so you retain complete administrative ownership and full control of your site.",
      },
      {
        id: "wp-faq-4",
        question: "Can my non-technical staff update text, images, and blog posts easily?",
        answer:
          "Yes. Layouts are built modularly with Elementor and structured ACF fields so your team can swap images, add client logos, publish posts, or update phone numbers safely without touching code.",
      },
      {
        id: "wp-faq-5",
        question: "Do you handle WordPress redesigns, migrations, and ongoing maintenance?",
        answer:
          "Yes. Drawing on maintenance work at BASSYS Technologies, I handle Hostinger website migrations, SSL setups, plugin conflict troubleshooting, Core Web Vitals cleanup, and periodic security backups while protecting existing live URLs.",
      },
    ],
    relatedServiceSlugs: [
      "ecommerce-development",
      "seo",
      "nextjs-development",
    ],
    relatedBlogSlugs: [
      "wordpress-vs-nextjs-for-business-websites",
      "website-development-cost-in-kerala",
      "editorial-grids-for-modern-brands",
    ],
    ctaHeading: "Ready to launch or upgrade your WordPress website?",
    ctaDescription:
      "Share your business goals or existing site URL for practical feedback on layout, Elementor architecture, speed, and launch timeline.",
    whatsappPrefill:
      "Hello Muhammed, I would like to discuss a WordPress development project.",
  },

  // ===========================================================================
  // 2. ECOMMERCE DEVELOPMENT
  // ===========================================================================
  {
    slug: "ecommerce-development",
    shortLabel: "eCommerce Development",
    eyebrow: "Online Stores & Retail Commerce",
    seoTitle: "eCommerce Website Developer in Kerala | Muhammed Shafi",
    metaDescription:
      "Custom eCommerce website development in Kerala: WooCommerce stores, WhatsApp ordering catalogs & React/MERN storefronts built for mobile buyers.",
    h1: "Custom eCommerce Website Development in Kerala",
    heroSummary:
      "From high-volume WooCommerce catalogs and jewelry WhatsApp ordering stores to custom React + MongoDB storefronts, I build mobile-first online shops designed to turn regional and international browsers into paying orders.",
    primaryKeyword: "eCommerce Website Development Kerala",
    supportingKeywords: [
      "eCommerce Website Developer in Kerala",
      "WooCommerce Developer in Kerala",
      "Custom eCommerce Website Development",
      "Online Store Development Kerala",
      "WhatsApp Ordering Website Development",
      "React eCommerce Development",
      "MERN Stack eCommerce Development",
    ],
    contactServiceOption: "eCommerce / WooCommerce Store",
    timeline: "2 – 5 Weeks",
    directAnswerTitle: "Which eCommerce architecture fits a Kerala retail brand best?",
    directAnswerText:
      "Stores needing quick inventory editing, coupon rules, and standard payment gateways thrive on WooCommerce, whereas retailers with consultative high-value items (like gold jewelry or B2B building materials) convert faster with product-level WhatsApp ordering integration. Brands requiring tailored catalog logic or bespoke admin panels benefit from a custom React.js + MongoDB storefront.",
    problemsAddressed: [
      {
        title: "Desktop-heavy stores that frustrate mobile shoppers",
        description:
          "Most Kerala and GCC retail traffic arrives from Instagram or WhatsApp links on smartphones—cluttered product cards and tiny checkout buttons kill conversions.",
      },
      {
        title: "Poor category & attribute filtering for large catalogs",
        description:
          "Shoppers browsing toys by age group, jewelry by collection, or apparel by size leave quickly if filtering requires constant full-page reloads.",
      },
      {
        title: "Missing WhatsApp closure for high-consideration purchases",
        description:
          "Regional buyers often want to confirm sizing, delivery timing, or custom designs directly on WhatsApp before completing payment.",
      },
      {
        title: "Unindexed product pages invisible on Google Search",
        description:
          "Auto-generated duplicate tags, missing descriptive product titles, and oversized PNG product photos keep store pages buried below marketplaces.",
      },
    ],
    offerings: [
      {
        title: "WooCommerce Storefront Development",
        description:
          "End-to-end WooCommerce architecture with clean category hierarchies, variations, coupons, tax/shipping configuration, and intuitive store administration.",
      },
      {
        title: "WhatsApp Ordering & Catalog Systems",
        description:
          "Structured online catalogs with direct product-specific WhatsApp inquiry/order triggers—proven live on retail storefronts like Ponnus Gold and Mehab Studio.",
      },
      {
        title: "Custom React & MERN Stack eCommerce",
        description:
          "Database-driven custom storefronts using React.js, Node.js, and MongoDB for brands needing bespoke product management workflows outside CMS limits.",
      },
      {
        title: "Cart, Checkout & Payment Gateway Integration",
        description:
          "Streamlined mobile checkout paired with supported payment gateway endpoints, clear order confirmation states, and customer email notifications.",
      },
      {
        title: "Product Filtering & Showcase UI",
        description:
          "Clean age-based, price-range, and category filtering (proven across multi-brand stores like Toys Gram KSA) optimized for fast thumb navigation.",
      },
      {
        title: "SEO-Friendly Product Architecture & Speed",
        description:
          "Descriptive product slugs, compressed WebP product imagery, semantic headings, and clean archive templates built to load quickly on 4G.",
      },
    ],
    benefits: [
      {
        title: "Zero Ongoing Marketplace Commissions",
        detail:
          "Own your customer database, brand storefront, and domain directly rather than losing margin to third-party aggregator marketplaces.",
      },
      {
        title: "Built for Both Cart Checkout & WhatsApp Sales",
        detail:
          "Combine self-serve cart checkout with 1-click WhatsApp product inquiries so every buyer segment converts naturally.",
      },
      {
        title: "Clean Order & Inventory Control",
        detail:
          "Update stock statuses, seasonal collections, pricing, and banners without relying on external agencies for daily catalog edits.",
      },
      {
        title: "Tested Across Kerala & GCC Retail Niches",
        detail:
          "Real store deployments spanning Saudi toy retail (Toys Gram KSA), gold jewelry (Ponnus Gold), fashion apparel (Zarva, Nuvia), and modern lighting (Huelux).",
      },
    ],
    comparisonHeading: "WooCommerce vs Custom React Commerce vs WhatsApp Ordering",
    comparisonRows: [
      {
        option: "WooCommerce Storefront",
        bestFor: "Retail brands with 20–1,000+ SKUs needing standard cart & payment checkout",
        strengths: "Rapid admin management, rich variation/coupon ecosystem, seamless WordPress blog integration",
        consideration: "Requires plugin discipline & image optimization to keep mobile speed high",
      },
      {
        option: "Custom React / MERN Store",
        bestFor: "Brands wanting bespoke product UX, custom dashboards, or API-driven catalogs",
        strengths: "Full UI freedom, fast client/SSR transitions, tailored MongoDB inventory & order models",
        consideration: "Higher custom engineering investment upfront than standard WooCommerce",
      },
      {
        option: "WhatsApp Ordering Store",
        bestFor: "Jewelry, boutiques, B2B hardware & high-touch regional retailers",
        strengths: "Instant human trust, zero checkout drop-off friction, fast time-to-market",
        consideration: "Best paired with clear product catalog organization when SKU counts are curated",
      },
    ],
    technologies: [
      "WooCommerce",
      "WordPress",
      "React.js",
      "MongoDB",
      "Node.js",
      "WhatsApp API",
      "Payment Gateways",
      "Technical SEO",
    ],
    featuredProjectSlugs: [
      "toysgram-ksa",
      "ponnus-gold",
      "zarva-fashion",
      "nuvia-boutique",
      "huelux-online",
      "mehab-studio",
    ],
    resumeSystemIds: ["rp-01"],
    whyChoosePoints: [
      {
        title: "5+ Live Storefronts + Full Stack E-Commerce Proof",
        detail:
          "Proven live builds for Toys Gram KSA, Ponnus Gold, Zarva Fashion, Nuvia Boutique, and Huelux Online alongside a custom React.js + MongoDB commerce system.",
      },
      {
        title: "Dual Expertise Across CMS & Custom Code",
        detail:
          "I recommend WooCommerce when it saves budget and custom React/MongoDB when your workflow truly demands bespoke software—no forced platform bias.",
      },
      {
        title: "Mobile-First Thumb & 4G Optimization",
        detail:
          "Store grids, filters, and image payloads are tuned so shoppers clicking Instagram or Google links browse smoothly without waiting on bulky galleries.",
      },
      {
        title: "Local & GCC Retail Familiarity",
        detail:
          "Hands-on experience building stores serving both Kerala buyers (Malappuram, Palakkad, Kochi) and Saudi/GCC online shoppers.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Catalog, Checkout & Gateway Planning",
        description:
          "Audit your product count, category hierarchy, payment/WhatsApp preference, and shipping rules to select WooCommerce or custom React/MERN.",
      },
      {
        step: "02",
        title: "Mobile Storefront & Filter Design",
        description:
          "Structure product cards, collection filters, trust badges, and cart/WhatsApp actions for effortless smartphone browsing.",
      },
      {
        step: "03",
        title: "Store Engineering & Product Setup",
        description:
          "Implement the catalog database, payment gateway or WhatsApp prefill flows, SEO metadata templates, and order notifications.",
      },
      {
        step: "04",
        title: "Checkout QA, Speed Check & Store Training",
        description:
          "Test end-to-end cart/WhatsApp flows on mobile and desktop, verify SSL, and train your team on adding products and handling orders.",
      },
    ],
    pricingGuidance: {
      heading: "Investment & Store Scope Planning",
      summary:
        "Store investment reflects catalog size, custom vs WooCommerce platform choice, payment gateway/WhatsApp workflows, and initial product upload requirements.",
      scopeFactors: [
        "Product catalogue with WhatsApp ordering & curated collection pages (faster launch)",
        "Complete WooCommerce online store with cart, shipping zones & payment gateway (typically 2–4 weeks)",
        "Custom React.js + MongoDB eCommerce web application with bespoke product management dashboard (3–6 weeks)",
      ],
    },
    serviceAreas: SERVICE_AREA_LIST,
    faqs: [
      {
        id: "ecom-faq-1",
        question: "Should my Kerala store choose WooCommerce, WhatsApp Ordering, or custom React?",
        answer:
          "Choose WooCommerce if you want built-in coupons, variable SKUs, and automated online cart checkout with easy dashboard updates. Choose WhatsApp Ordering (like Ponnus Gold) when customers inspect designs or discuss pricing directly before buying. Choose custom React/MongoDB when you need unique UI flows or custom backend dashboards.",
      },
      {
        id: "ecom-faq-2",
        question: "Can you integrate WhatsApp ordering directly on individual product pages?",
        answer:
          "Yes. Product-level WhatsApp buttons can prefill the exact product name, category, and inquiry text straight into your sales WhatsApp chat, making it easy for mobile buyers to confirm stock or place custom orders.",
      },
      {
        id: "ecom-faq-3",
        question: "Can I add new products and manage orders myself after launch?",
        answer:
          "Yes. Both WooCommerce dashboards and custom React admin panels are structured so you can upload new products, adjust prices, mark items out of stock, and review incoming orders independently.",
      },
      {
        id: "ecom-faq-4",
        question: "Will the store load fast and show clean product titles on Google?",
        answer:
          "Every product image is compressed to WebP/responsive sizes with lazy loading below the fold, paired with descriptive product URLs, clean heading structure, and mobile-responsive layouts built for organic search discovery.",
      },
      {
        id: "ecom-faq-5",
        question: "Do you support stores for businesses outside Kerala such as UAE or Saudi Arabia?",
        answer:
          "Yes. Portfolio stores include international builds like Toys Gram KSA alongside Kerala retail brands, collaborating smoothly over WhatsApp, Google Meet, and clear milestone check-ins.",
      },
    ],
    relatedServiceSlugs: [
      "wordpress-development",
      "seo",
      "full-stack-development",
    ],
    relatedBlogSlugs: [
      "website-development-cost-in-kerala",
      "why-small-businesses-need-a-professional-website",
      "wordpress-vs-nextjs-for-business-websites",
    ],
    ctaHeading: "Ready to turn your product catalog into an online storefront?",
    ctaDescription:
      "Tell me roughly how many products you sell and whether you prefer online checkout, WhatsApp ordering, or a custom dashboard.",
    whatsappPrefill:
      "Hello Muhammed, I'd like to build an eCommerce / WooCommerce store.",
  },

  // ===========================================================================
  // 3. FULL STACK DEVELOPMENT
  // ===========================================================================
  {
    slug: "full-stack-development",
    shortLabel: "Full Stack Development",
    eyebrow: "MERN Stack & Custom Web Apps",
    seoTitle: "Full Stack Web Development in Kerala | Muhammed Shafi",
    metaDescription:
      "Custom Full Stack & MERN web development in Kerala: React, Next.js, Node.js, Express, MongoDB web apps, REST APIs, CRM dashboards & automation.",
    h1: "Custom Full Stack Web Development Solutions",
    heroSummary:
      "Focused purely on custom software & web application engineering—building MERN Stack platforms, Node.js/Express REST APIs, MongoDB databases, authentication systems, and operational dashboards when standard CMS websites aren't enough.",
    primaryKeyword: "Full Stack Web Development in Kerala",
    supportingKeywords: [
      "Full Stack Web Developer in Kerala",
      "MERN Stack Developer Kerala",
      "Node.js Developer Kerala",
      "MongoDB Developer Kerala",
      "Custom Web Application Development Kerala",
      "Backend API Development",
      "React Full Stack Development",
    ],
    contactServiceOption: "Full Stack Web Application",
    timeline: "3 – 6 Weeks",
    directAnswerTitle: "When do businesses need custom Full Stack engineering over a CMS?",
    directAnswerText:
      "When your operations depend on custom user accounts, multi-role admin dashboards, tailored database workflows (like agency CRMs or attendance tracking), or integrating third-party REST APIs and WhatsApp automation—building a MERN or Next.js + Node.js application gives complete architectural ownership without fighting CMS plugin workarounds.",
    problemsAddressed: [
      {
        title: "Spreadsheets breaking down across growing agency or SME teams",
        description:
          "Tracking leads, follow-ups, staff attendance, or inventory across scattered sheets causes missed follow-ups and zero accountability.",
      },
      {
        title: "Rigid templates that cannot handle custom business logic",
        description:
          "Trying to force custom portals, role permissions, or multi-step calculators onto plugin-heavy CMS setups creates brittle security and slow performance.",
      },
      {
        title: "Disconnected software tools that never sync customer data",
        description:
          "Website enquiry forms, WhatsApp notifications, and internal CRMs operate in silos when clean backend REST APIs are missing.",
      },
      {
        title: "Opaque vendor lock-in without maintainable code ownership",
        description:
          "Businesses need clean React/Next.js + Node.js codebases backed by Git/GitHub version control so internal or future developers can scale effortlessly.",
      },
    ],
    offerings: [
      {
        title: "End-to-End MERN Stack Web Applications",
        description:
          "Complete MongoDB, Express.js, React.js, and Node.js applications engineered cleanly from database schema design to production deployment.",
      },
      {
        title: "REST API Architecture & Backend Engineering",
        description:
          "Structured Node.js and Express endpoints with server-side validation, input sanitization, rate-limiting discipline, and predictable JSON contracts.",
      },
      {
        title: "MongoDB Schema Design & Data Modeling",
        description:
          "Scalable document models, relational references, indexed queries, and clean aggregation pipelines for product catalogs, leads, and operational records.",
      },
      {
        title: "Authentication & Role-Based Authorization",
        description:
          "Secure user onboarding, protected routes, and administrative access controls tailored for staff, managers, or portal customers.",
      },
      {
        title: "Admin Dashboards, CRM & Attendance Systems",
        description:
          "Custom operational tools modeled directly on real built systems including Digital Marketing Agency CRM and Smart Attendance Management dashboards.",
      },
      {
        title: "Third-Party Webhooks & WhatsApp Automation",
        description:
          "Seamless integration with mail APIs, CRM webhooks, and automated WhatsApp notification workflows connected to form or dashboard actions.",
      },
    ],
    benefits: [
      {
        title: "Architecture Tailored to Your Exact Workflow",
        detail:
          "Every field, dashboard filter, and permission rule mirrors how your business actually operates—never forcing staff into rigid SaaS bloat.",
      },
      {
        title: "Unified Single-Language JavaScript/TypeScript Stack",
        detail:
          "Sharing clean data models across React/Next.js frontend and Node.js/Express backend speeds up debugging and long-term maintenance.",
      },
      {
        title: "Clean Git/GitHub Repository Ownership",
        detail:
          "Source code lives in organized Git repositories with clean environment variable separation and zero hardcoded API keys.",
      },
      {
        title: "Built to Evolve Alongside Your Operations",
        detail:
          "Modular REST APIs make adding mobile clients, extra admin modules, or external analytics straightforward as your team scales.",
      },
    ],
    technologies: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "TypeScript",
      "Git & GitHub",
      "WhatsApp Integration",
    ],
    featuredProjectSlugs: ["muhammed-shafi-2025", "sijin-koovallor"],
    resumeSystemIds: ["rp-01", "rp-02", "rp-04"],
    whyChoosePoints: [
      {
        title: "Diploma in MEAN & MERN Stack Development",
        detail:
          "Formal full-stack engineering foundation from Addon Career Platform Pvt. Ltd., applied across real agency, commerce, and business automation builds.",
      },
      {
        title: "Proven Custom CRM & Automation Systems",
        detail:
          "Designed and built Agency CRM Software, Smart Attendance Management & WhatsApp Automation (Next.js + Node.js), and a Full Stack React + MongoDB store.",
      },
      {
        title: "Founder & Technical Lead Perspective (Zaynlo)",
        detail:
          "Combining software engineering with agency workflow experience ensures technical dashboards genuinely solve operational bottlenecks.",
      },
      {
        title: "Clean Engineering Beyond Tutorials",
        detail:
          "Production discipline including input sanitization, rate limiting, accessible markup, responsive grids, and clear environment configuration.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Workflow Mapping & Schema Spec",
        description:
          "Document user roles, data entities, third-party APIs/webhooks, and MVP milestones before writing backend or UI code.",
      },
      {
        step: "02",
        title: "API Contracts & Database Modeling",
        description:
          "Build validated Express/Node.js or Next.js route handlers connected to MongoDB schemas and test core CRUD/auth endpoints early.",
      },
      {
        step: "03",
        title: "React / Next.js Interface Integration",
        description:
          "Connect responsive forms, dashboard views, state management, and error states with smooth keyboard & mobile usability.",
      },
      {
        step: "04",
        title: "Security Checks, Production Deploy & Docs",
        description:
          "Verify environment secrets separation, SSL hosting deployment, and hand over organized Git code with clear walkthrough notes.",
      },
    ],
    pricingGuidance: {
      heading: "Custom Engineering Scope & Milestones",
      summary:
        "Custom web applications are quoted by milestone complexity—number of user roles, database entities, third-party API/WhatsApp integrations, and dashboard workflows.",
      scopeFactors: [
        "Focused custom API + frontend web application or MVP dashboard (typically 3–4 weeks)",
        "Multi-role CRM, attendance tracker, or custom MongoDB eCommerce system with automation (typically 4–6+ weeks)",
        "Ongoing feature iterations, API integrations, or legacy frontend-to-MERN upgrades",
      ],
    },
    serviceAreas: SERVICE_AREA_LIST,
    faqs: [
      {
        id: "fs-faq-1",
        question: "What is the difference between this Full Stack service and WordPress?",
        answer:
          "WordPress excels at content-driven marketing sites and standard WooCommerce stores. Full Stack development (MERN / Next.js + Node.js + MongoDB) is designed for custom web applications—such as agency CRMs, attendance dashboards, custom portals, and bespoke API workflows.",
      },
      {
        id: "fs-faq-2",
        question: "Do you build standalone backend REST APIs and WhatsApp integrations?",
        answer:
          "Yes. I build structured Node.js and Express REST APIs backed by MongoDB, including form validation, webhook endpoints, email API integrations, and automated WhatsApp notification workflows.",
      },
      {
        id: "fs-faq-3",
        question: "Will I receive the full Git source code and database ownership?",
        answer:
          "Yes. Every custom project is structured cleanly in Git/GitHub with separated environment configuration (.env) and handed over directly so your business owns the codebase.",
      },
      {
        id: "fs-faq-4",
        question: "How long does a custom MERN Stack web application take?",
        answer:
          "Focused MVPs and custom dashboards typically take 3 to 4 weeks, while broader multi-role systems like custom agency CRMs or full-stack commerce apps take 4 to 6+ weeks depending on integration depth.",
      },
      {
        id: "fs-faq-5",
        question: "Can you start with an MVP web app and expand modules in later phases?",
        answer:
          "Yes. Architecture is structured around modular APIs and reusable React components so we can launch core workflows quickly and add reporting, exports, or extra user roles safely over time.",
      },
    ],
    relatedServiceSlugs: [
      "software-development",
      "nextjs-development",
      "seo",
    ],
    relatedBlogSlugs: [
      "nextjs-tailwind-component-craft",
      "website-development-cost-in-kerala",
      "freelance-web-developer-vs-agency-kerala",
    ],
    ctaHeading: "Planning a custom web app, CRM, or API integration?",
    ctaDescription:
      "Share the workflow you want to automate or custom features your site needs—I will outline a clean MERN or Next.js technical approach.",
    whatsappPrefill:
      "Hello Muhammed, I would like to discuss a Full Stack / MERN web application.",
  },

  // ===========================================================================
  // 4. NEXT.JS & REACT DEVELOPMENT
  // ===========================================================================
  {
    slug: "nextjs-development",
    shortLabel: "Next.js & React Development",
    eyebrow: "Modern Frontend & App Router Engineering",
    seoTitle: "Next.js & React Developer in Kerala | Muhammed Shafi",
    metaDescription:
      "Hire a Next.js & React.js developer in Kerala for fast SSR/SSG business websites, Tailwind CSS UI systems, Framer Motion craft & Core Web Vitals.",
    h1: "High-Performance Next.js & React Development",
    heroSummary:
      "Engineering ultra-fast, search-indexable websites and modern React frontends powered by Next.js App Router, Tailwind CSS, semantic HTML, and GPU-friendly motion—built for brands across Kerala and global remote teams.",
    primaryKeyword: "Next.js Developer in Kerala",
    supportingKeywords: [
      "React.js Developer in Kerala",
      "Freelance Next.js Developer",
      "Hire React Developer Kerala",
      "Frontend Developer Kerala",
      "Custom React Website Development",
      "Next.js Website Development",
      "SEO-Friendly React Websites",
    ],
    contactServiceOption: "Next.js & React Website",
    timeline: "2 – 4 Weeks",
    directAnswerTitle: "Why do growing brands choose Next.js over standard templates or plain React?",
    directAnswerText:
      "Plain client-side React ships an empty HTML shell until JavaScript runs, which can slow initial mobile display and search crawling. Next.js renders complete pages on the server or at build time (SSR/SSG) so Google and users see crisp headings, metadata, and structured data immediately—while keeping smooth React interactivity.",
    problemsAddressed: [
      {
        title: "Client-only React sites that struggle on Google search",
        description:
          "Single-page React apps without server rendering often lack per-route metadata, canonical control, and instant HTML content for crawlers.",
      },
      {
        title: "Sluggish mobile performance from heavy animations & bundles",
        description:
          "Unoptimized JavaScript animations and blocking preloaders delay Largest Contentful Paint (LCP) and frustrate mobile users on 4G.",
      },
      {
        title: "Generic cookie-cutter templates that hide brand identity",
        description:
          "Ambitious design agencies, founders, and startups need tailored visual typography and interaction craft rather than recycled layouts.",
      },
      {
        title: "Frontend codebases that become messy as pages grow",
        description:
          "Without reusable component primitives and TypeScript structure, every new campaign landing page slows down development.",
      },
    ],
    offerings: [
      {
        title: "Custom Next.js Business & Flagship Websites",
        description:
          "Complete App Router sites built for speed, crisp editorial typography, custom interactive sections, and strong organic SEO discovery.",
      },
      {
        title: "React.js UI Systems & Component Engineering",
        description:
          "Modular, type-safe React.js + Tailwind CSS design systems built from scratch or translated accurately from design files.",
      },
      {
        title: "Server-Side Rendering (SSR) & Static Generation (SSG)",
        description:
          "Choosing per-route rendering strategies intelligently so service pages render statically at edge speed while API endpoints run dynamically.",
      },
      {
        title: "SEO-Ready Architecture, JSON-LD & GEO Markup",
        description:
          "Unique per-route metadata, canonical URLs, dynamic XML sitemaps, clean heading hierarchy, and rich Schema.org graphs built natively.",
      },
      {
        title: "Core Web Vitals & Lightweight 60fps Motion",
        description:
          "Async LazyMotion splitting, composited CSS transforms, WebP sizing, and zero-CLS fonts engineered to respect prefers-reduced-motion.",
      },
      {
        title: "Headless CMS & REST API Frontend Integration",
        description:
          "Connecting clean React/Next.js frontends cleanly to WordPress headless endpoints, Node.js/Express APIs, or external webhooks.",
      },
    ],
    benefits: [
      {
        title: "Instant Server-Rendered First Impression",
        detail:
          "Visitors and search crawlers receive real HTML headings, links, and metadata immediately—without staring at empty loading screens.",
      },
      {
        title: "Measurable Core Web Vitals Discipline",
        detail:
          "Built using the exact Next.js performance engineering behind this portfolio (achieving 98–100 Lighthouse Performance & 100 SEO/Accessibility).",
      },
      {
        title: "Effortless Future Scaling",
        detail:
          "Component architecture makes launching future service landing pages, case studies, or blog articles cleanly maintainable.",
      },
      {
        title: "Premium Brand Feel Without Bloat",
        detail:
          "Thoughtful micro-interactions and smooth navigation that elevate trust for agencies, SaaS teams, and modern service brands.",
      },
    ],
    comparisonHeading: "How Next.js App Router Compares in Plain Business Terms",
    comparisonRows: [
      {
        option: "Next.js (SSR / Static Generation)",
        bestFor: "Business flagships, SaaS marketing sites, SEO landing pages & portfolios",
        strengths: "Instant server HTML, dynamic per-URL SEO metadata, Core Web Vitals speed + React UX",
        consideration: "Requires Node/SSR hosting (Vercel, VPS, Coolify) for dynamic APIs & Image optimizer",
      },
      {
        option: "Plain React.js SPA (Vite)",
        bestFor: "Logged-in SaaS apps, internal company CRM panels & authenticated tools",
        strengths: "Simple static client deployment when public Google organic indexing isn't needed",
        consideration: "Weaker public SEO & slower initial mobile paint compared to Next.js",
      },
      {
        option: "Headless Next.js + APIs",
        bestFor: "Teams wanting editorial content workflows paired with ultra-fast custom React UI",
        strengths: "Combines familiar content updates with modern React/Tailwind speed and security",
        consideration: "Two layers to maintain—only recommended when team editing scale needs it",
      },
    ],
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "App Router",
      "REST APIs",
      "Core Web Vitals",
    ],
    featuredProjectSlugs: ["muhammed-shafi-2025", "sijin-koovallor"],
    resumeSystemIds: ["rp-02", "rp-03"],
    whyChoosePoints: [
      {
        title: "Live Next.js Proof You Can Inspect Right Now",
        detail:
          "This very site runs on Next.js 16 App Router with semantic HTML, full JSON-LD entity graphs, async LazyMotion, and Lighthouse 98–100 scores.",
      },
      {
        title: "Deep React, Tailwind & TypeScript Craft",
        detail:
          "Built production React portfolios (`muhammed-shafi-2025`, `sijin-koovallor`) and Next.js operational systems (`Smart Attendance Management`).",
      },
      {
        title: "SEO & Accessibility Built Into Every Component",
        detail:
          "From single-H1 enforcement and Agentic Browsing semantics to WebP responsive image sizing—no SEO afterthoughts bolted on late.",
      },
      {
        title: "Direct Remote Collaboration for Kerala, Kochi & GCC Teams",
        detail:
          "Based in Pattambi and collaborating seamlessly with startups and agencies in Kochi, Malappuram, Calicut, Bangalore, and the GCC.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Architecture & Rendering Strategy",
        description:
          "Define routes, SSG/SSR requirements, API endpoints, and SEO keyword/metadata hierarchy for every planned URL.",
      },
      {
        step: "02",
        title: "Design System & Tailwind Components",
        description:
          "Establish typography scale, color tokens, responsive grid spacing, and reusable accessible UI cards & navigation.",
      },
      {
        step: "03",
        title: "App Router Build, Motion & Schema",
        description:
          "Implement TypeScript pages, dynamic XML sitemaps, JSON-LD structured data, contact/lead routes, and composited 60fps interactions.",
      },
      {
        step: "04",
        title: "Lighthouse, Accessibility & Deploy QA",
        description:
          "Benchmark cold mobile LCP, CLS, keyboard navigation, and mobile touch targets before deploying to Vercel or Node SSR hosting.",
      },
    ],
    pricingGuidance: {
      heading: "Engagement & Build Scope",
      summary:
        "Next.js & React projects scale cleanly based on page templates, custom animation/UX complexity, API integrations, and dynamic content architecture.",
      scopeFactors: [
        "Focused React/Next.js portfolio, startup flagship, or product landing site (typically 2–3 weeks)",
        "Multi-route SEO-engineered Next.js marketing platform with blog/case-study templates & API forms (typically 3–4 weeks)",
        "Custom interactive React frontend paired with Node.js/MongoDB or existing backend APIs",
      ],
    },
    serviceAreas: SERVICE_AREA_LIST,
    faqs: [
      {
        id: "next-faq-1",
        question: "Where can I hire a Next.js and React.js developer in Kerala?",
        answer:
          "You can work directly with Muhammed Shafi from Pattambi, Kerala for in-person or remote Next.js and React.js projects—serving businesses across Malappuram, Palakkad, Kochi, Calicut, India, and GCC teams.",
      },
      {
        id: "next-faq-2",
        question: "Why choose Next.js instead of a standard React.js website?",
        answer:
          "Standard React apps render mostly in the browser, which hurts initial mobile load time and search engine readability. Next.js pre-renders clean HTML with per-page SEO metadata and fast WebP optimization while giving you the exact same React UI flexibility.",
      },
      {
        id: "next-faq-3",
        question: "Is a Next.js website hard for a small team to maintain?",
        answer:
          "Not when structured cleanly. Static content like services and case studies lives in well-organized TypeScript data files, or we can connect a headless CMS/Markdown workflow when marketing teams publish updates frequently.",
      },
      {
        id: "next-faq-4",
        question: "Can you migrate a slow legacy or WordPress site to Next.js without losing SEO?",
        answer:
          "Yes. We map all existing URL slugs, preserve or improve metadata and JSON-LD schema, configure clean redirects for any changed URLs, and upgrade mobile Core Web Vitals.",
      },
      {
        id: "next-faq-5",
        question: "Do you handle animations and Figma-to-React UI implementation?",
        answer:
          "Yes. UI layouts are translated cleanly into responsive Tailwind CSS components layered with lightweight, reduced-motion-safe interactions tuned for smooth 60fps performance.",
      },
    ],
    relatedServiceSlugs: [
      "seo",
      "full-stack-development",
      "software-development",
    ],
    relatedBlogSlugs: [
      "wordpress-vs-nextjs-for-business-websites",
      "nextjs-tailwind-component-craft",
      "designing-60fps-scroll-motion",
    ],
    ctaHeading: "Want a fast, SEO-ready Next.js or React website?",
    ctaDescription:
      "Share your design link, existing site URL, or product brief—we will map out a fast, maintainable App Router build.",
    whatsappPrefill:
      "Hello Muhammed, I would like to discuss a Next.js / React development project.",
  },

  // ===========================================================================
  // 5. TECHNICAL SEO & WEBSITE OPTIMISATION
  // ===========================================================================
  {
    slug: "seo",
    shortLabel: "Technical SEO & Audit",
    eyebrow: "Technical SEO & Performance",
    seoTitle: "Technical SEO & Website Optimisation in Kerala | Shafi",
    metaDescription:
      "Technical SEO audits, Core Web Vitals optimization, structured data, canonical architecture, WordPress/Next.js speed tuning & GEO readiness in Kerala.",
    h1: "SEO-Friendly Website Development & Technical SEO",
    heroSummary:
      "A great design cannot generate enquiries if search engines struggle to crawl, render, or trust it. I combine hands-on frontend engineering with technical SEO, Core Web Vitals tuning, structured data, and crawlable site architecture for businesses across Kerala.",
    primaryKeyword: "SEO-Friendly Website Development",
    supportingKeywords: [
      "Technical SEO Services Kerala",
      "Technical SEO Expert Kerala",
      "Website SEO Optimisation Kerala",
      "Core Web Vitals Optimisation",
      "Website SEO Audit",
      "Structured Data Implementation",
      "WordPress Technical SEO",
      "Next.js SEO",
      "Website Redesign SEO",
      "Generative Engine Optimization",
    ],
    contactServiceOption: "Technical SEO & Website Audit",
    ctaButtonLabel: "Request a Technical SEO Audit",
    timeline: "1 – 2 Weeks",
    directAnswerTitle: "What does technical SEO & website optimisation actually fix?",
    directAnswerText:
      "Technical SEO ensures search bots can crawl, render, index, and understand every key page without roadblocks. In practice, that means eliminating blocking JavaScript/CSS overlays, enforcing clean canonical URLs and XML sitemaps, wiring valid JSON-LD structured data, compressing oversized assets, and structuring clear H1-to-H3 heading hierarchies.",
    problemsAddressed: [
      {
        title: "Websites that look fine visually but hide content from crawlers",
        description:
          "Heavy client-side rendering, splash preloaders, or CSS `opacity: 0` traps delay Largest Contentful Paint (LCP) and prevent reliable server-rendered indexing.",
      },
      {
        title: "Duplicate URLs, missing canonicals, and broken redirect chains",
        description:
          "Uncontrolled query parameters, www/non-www mismatches, or neglected redesign migrations dilute authority and trigger crawl waste.",
      },
      {
        title: "Unstructured metadata and missing entity relationships",
        description:
          "Generic titles, missing Open Graph cards, or disconnected schema prevent search engines and AI search tools from associating your brand with specific services and locations.",
      },
      {
        title: "Slow mobile loading over everyday Kerala networks",
        description:
          "Oversized uncompressed PNGs, unused scripts, and layout shifts degrade Core Web Vitals and cause mobile visitors to bounce before contacting you.",
      },
    ],
    offerings: [
      {
        title: "Complete Website Technical SEO Audits",
        description:
          "End-to-end inspection of crawlability, indexability, status codes, broken links, duplicate content signals, and heading hierarchies.",
      },
      {
        title: "XML Sitemaps, Robots.txt & Canonical Architecture",
        description:
          "Clean `sitemap.xml` generation, non-blocking `robots.txt` directives, self-referencing canonicals, and strict HTTP 404/301 handling.",
      },
      {
        title: "Core Web Vitals & Mobile Speed Optimisation",
        description:
          "WebP/AVIF asset conversion, responsive `sizes`, font subsetting, reduced JavaScript hydration, and CLS elimination for WordPress and Next.js.",
      },
      {
        title: "JSON-LD Structured Data & Entity Linking",
        description:
          "Type-safe Schema.org markup (`Person`, `Organization`, `Service`, `WebPage`, `BreadcrumbList`, `FAQPage`, `CreativeWork`, `BlogPosting`) wired via consistent `@id` nodes.",
      },
      {
        title: "GEO & AI Search Readiness",
        description:
          "Clear server-rendered service explanations, direct Q&A sections, verified credentials, clean internal links, and optional `/llms.txt` discovery files (note: `llms.txt` is an optional convention and never guarantees AI visibility).",
      },
      {
        title: "SEO-Friendly Website Redesigns & Migrations",
        description:
          "Upgrading outdated WordPress or static websites while preserving valuable URLs, content equity, backlinks, and search visibility.",
      },
    ],
    benefits: [
      {
        title: "Real Engineering Fixes, Not Just Automated PDF Audits",
        detail:
          "Instead of handing over generic tool exports, I inspect and fix the actual HTML, Next.js metadata, WordPress templates, images, and CSS.",
      },
      {
        title: "Measured Lab Improvements With Honest Boundaries",
        detail:
          "On this portfolio's local production build (`shafi.zaynlo.com`), Phase 4/4.1 optimizations moved local Chrome DevTools cold mobile LCP from 4,875 ms to 2,233 ms in lab tests—always distinguished honestly from real-user field CrUX telemetry.",
      },
      {
        title: "Cleaner Accessibility & Agentic Browsing Compliance",
        detail:
          "Semantic buttons, links, proper landmarks, and >=44px mobile touch targets improve both human usability and screen-reader/automated agent parsing.",
      },
      {
        title: "Local SEO & Service Clarity",
        detail:
          "Consistent Pattambi, Malappuram, Palakkad, and Kerala service-area context without doorway pages or keyword stuffing.",
      },
    ],
    comparisonHeading: "Technical SEO Focus: WordPress vs. Next.js",
    comparisonRows: [
      {
        option: "WordPress Technical SEO",
        bestFor: "Existing corporate sites, blogs & WooCommerce stores",
        strengths:
          "Trimming heavy plugins, caching headers, WebP image compression, clean permalinks & schema alignment.",
        consideration:
          "Requires disciplined theme hygiene so future plugin updates don't reintroduce render bloat.",
      },
      {
        option: "Next.js App Router SEO",
        bestFor: "Custom web apps, high-speed service platforms & portfolios",
        strengths:
          "Server-rendered HTML, dynamic `sitemap.ts`/`robots.ts`, `metadataBase` canonicals, `next/image` & minimal client JS.",
        consideration:
          "Client-only animations must avoid hiding initial above-the-fold SSR content.",
      },
    ],
    technologies: [
      "Next.js Metadata API",
      "Schema.org JSON-LD",
      "Core Web Vitals",
      "Lighthouse & DevTools",
      "Google Search Console",
      "WordPress Speed Tuning",
      "Semantic HTML5",
      "WebP / Responsive Images",
      "robots.txt & XML Sitemaps",
    ],
    featuredProjectSlugs: [
      "bassys-technologies",
      "advozo-digital",
      "nyn-digital",
      "textora",
      "flybeyond-holidays",
    ],
    whyChoosePoints: [
      {
        title: "Developer-First Technical Execution",
        detail:
          "Deep familiarity with DOM rendering, hydration overhead, image sizing, and HTTP headers means bottlenecks get resolved cleanly at code level.",
      },
      {
        title: "Zero Misleading Ranking Guarantees",
        detail:
          "Honest diagnostics distinguishing technical crawl readiness from search rankings, traffic estimates, or Rich Result eligibility.",
      },
      {
        title: "Separate Discovery vs. Training Crawler Controls",
        detail:
          "Clean `robots.txt` policies keeping search and AI search bots crawlable while respecting optional training crawler preferences.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Website & Crawl Audit",
        description:
          "Inspect rendered HTML, canonicals, sitemaps, headings, structured data, broken links, and lab mobile performance.",
      },
      {
        step: "02",
        title: "Issue Prioritisation",
        description:
          "Group findings by crawl/index blockers, Core Web Vitals bottlenecks, metadata gaps, and internal linking opportunities.",
      },
      {
        step: "03",
        title: "Technical Implementation",
        description:
          "Implement clean metadata, semantic headings, JSON-LD graphs, image optimization, and redirect/404 fixes directly in code or WordPress.",
      },
      {
        step: "04",
        title: "Validation & Production Verification",
        description:
          "Verify zero console errors, clean `robots.txt` & `sitemap.xml`, Search Console URL inspection readiness, and post-launch monitoring.",
      },
    ],
    pricingGuidance: {
      heading: "How technical SEO audits & optimization are scoped",
      summary:
        "Audits and fixes depend on website size, platform (WordPress vs. custom Next.js/React), and whether you need a diagnostic audit only or hands-on code implementation.",
      scopeFactors: [
        "Platform stack (WordPress/Elementor vs. custom React/Next.js codebase)",
        "Total URL count, template types, and eCommerce catalogue complexity",
        "Scope of image compression, bundle reduction, and structured data work",
        "Whether redesign URL-redirect mapping is required",
      ],
    },
    serviceAreas: SERVICE_AREA_LIST,
    faqs: [
      {
        id: "seo-faq-1",
        question: "What is included in a Technical SEO audit?",
        answer:
          "A Technical SEO audit inspects crawlability, XML sitemaps, robots.txt rules, canonical URLs, HTTP 404/redirect handling, title/meta uniqueness, H1-H3 semantic structure, Schema.org JSON-LD markup, internal linking, broken images, and mobile rendering performance.",
      },
      {
        id: "seo-faq-2",
        question: "Can you fix Core Web Vitals and mobile speed issues on an existing WordPress or Next.js site?",
        answer:
          "Yes. I audit image payloads, oversized PNG/JPEG assets, render-blocking scripts, font loading, and layout shifts directly in your WordPress theme or Next.js codebase rather than only exporting generic reports.",
      },
      {
        id: "seo-faq-3",
        question: "Does adding llms.txt or FAQ schema guarantee AI citations or Google rich results?",
        answer:
          "No. `llms.txt` is an optional discovery convention and valid `FAQPage` JSON-LD does not guarantee rich snippets or AI citations. Clear server-rendered content, verified credentials, and consistent entity data support discoverability honestly without guarantees.",
      },
      {
        id: "seo-faq-4",
        question: "How do you protect existing Google visibility during a website redesign?",
        answer:
          "Before deploying a redesign, every existing URL is inventoried so valuable slugs are preserved or mapped with clean permanent redirects, alongside updated canonicals, metadata, and sitemaps.",
      },
    ],
    relatedServiceSlugs: [
      "nextjs-development",
      "wordpress-development",
      "ecommerce-development",
    ],
    relatedBlogSlugs: [
      "how-to-choose-a-web-developer-in-kerala",
      "designing-60fps-scroll-motion",
      "wordpress-vs-nextjs-for-business-websites",
    ],
    ctaHeading: "Want a clear technical SEO & speed audit for your site?",
    ctaDescription:
      "Share your live website URL and platform—we will identify crawl bottlenecks, metadata gaps, and mobile rendering improvements.",
    whatsappPrefill:
      "Hello Muhammed, I would like to request a Technical SEO audit for my website.",
  },

  // ===========================================================================
  // 6. CUSTOM SOFTWARE DEVELOPMENT & CRM AUTOMATION
  // ===========================================================================
  {
    slug: "software-development",
    shortLabel: "Custom Software & CRM",
    eyebrow: "Business Software & Automation",
    seoTitle: "Custom CRM & Software Development in Kerala | Shafi",
    metaDescription:
      "Custom CRM software, employee attendance systems, agency management dashboards & business workflow automation built in Kerala with React, Next.js, Node.js & MongoDB.",
    h1: "Custom Software Solutions for Growing Businesses",
    heroSummary:
      "When spreadsheets, disconnected SaaS subscriptions, and manual WhatsApp follow-ups slow your team down, I engineer tailored operational software—custom CRMs, attendance management systems, and agency workflow dashboards designed around how your business actually operates.",
    primaryKeyword: "Custom Software Development Kerala",
    supportingKeywords: [
      "CRM Software Development Kerala",
      "Business Software Development Kerala",
      "Custom CRM Development Kerala",
      "Attendance Management Software Development",
      "Agency Management Software",
      "Business Process Automation",
      "Custom Admin Dashboard Development",
      "WhatsApp Workflow Automation",
      "Employee Management Software",
    ],
    contactServiceOption: "Custom CRM / Business Software",
    ctaButtonLabel: "Discuss Your Custom Software Requirements",
    timeline: "3 – 8 Weeks",
    directAnswerTitle: "When does a business need custom software instead of off-the-shelf SaaS?",
    directAnswerText:
      "Off-the-shelf CRMs and HR tools often charge recurring per-user fees for dozens of unused features while still forcing your staff back into manual spreadsheets. Custom business software lets you own a focused system built around your exact lead pipeline, attendance rules, role permissions, and reporting dashboards.",
    problemsAddressed: [
      {
        title: "Leads and client follow-ups scattered across chats and spreadsheets",
        description:
          "Sales and agency teams lose track of enquiry status, pending follow-ups, and assigned owners when data lives across personal WhatsApp chats and Excel files.",
      },
      {
        title: "Manual employee attendance and leave calculations",
        description:
          "Tracking daily punch-ins, working hours, leave balances, and monthly summaries manually creates payroll errors and management overhead.",
      },
      {
        title: "Disconnected project, client, and team coordination",
        description:
          "Agencies and service businesses struggle when client billing, task status, and lead pipelines sit in separate disconnected tools.",
      },
      {
        title: "Rising per-seat SaaS subscriptions with rigid workflows",
        description:
          "Scaling teams face compounding monthly SaaS bills for tools that still cannot automate their specific WhatsApp notifications or regional approval steps.",
      },
    ],
    offerings: [
      {
        title: "Custom CRM Software Development",
        description:
          "Lead capture, customer profiles, sales pipelines, follow-up reminders, client communication logs, project tracking, role permissions, and executive reporting.",
      },
      {
        title: "Attendance Management Software",
        description:
          "Employee punch-in/punch-out tracking, working-hour calculation, leave requests, admin approval dashboards, attendance reports, and optional WhatsApp alert workflows.",
      },
      {
        title: "Digital Marketing Agency Management Systems",
        description:
          "Centralised client onboarding, lead management, project/task tracking, team coordination, workflow automation, and client status reporting.",
      },
      {
        title: "Business Process Automation & API Integrations",
        description:
          "Eliminating repetitive manual data entry by connecting website enquiry forms, internal databases, webhooks, and WhatsApp notification triggers cleanly.",
      },
      {
        title: "Role-Based Admin Dashboards & Data Ownership",
        description:
          "Clear separation between admin, manager, and staff views backed by MongoDB schemas, REST APIs, and structured backup practices.",
      },
      {
        title: "Security Controls & Maintainable Handover",
        description:
          "Authentication, input validation, role-based access control (RBAC), and documented deployment workflows—built with pragmatic security hygiene without claiming absolute risk immunity.",
      },
    ],
    benefits: [
      {
        title: "Workflow-First Design for Non-Technical Staff",
        detail:
          "Clean dashboards built for daily operational speed on desktop and mobile—minimal training required for your team.",
      },
      {
        title: "Zero Per-User Licensing Lock-In",
        detail:
          "Own your custom codebase and MongoDB database rather than paying escalating per-seat monthly SaaS fees as your headcount grows.",
      },
      {
        title: "Clear Distinction: Operational Software vs. Public Marketing Sites",
        detail:
          "Built specifically for internal operations, approvals, and workflow automation rather than public brochure marketing.",
      },
      {
        title: "Direct Architect Collaboration Across Kerala",
        detail:
          "Work directly from scoping to rollout with the engineer writing your frontend, APIs, and database logic.",
      },
    ],
    comparisonHeading: "Custom Business Software vs. Generic SaaS Tools",
    comparisonRows: [
      {
        option: "Custom CRM / Internal Software",
        bestFor: "Agencies, SMEs & clinics with specific pipelines or attendance rules",
        strengths:
          "Tailored permissions, custom WhatsApp/webhook automation, single codebase ownership & zero per-seat fees.",
        consideration:
          "Upfront scoping and development sprint before launch plus routine hosting/backup maintenance.",
      },
      {
        option: "Off-the-Shelf SaaS Subscriptions",
        bestFor: "Standard single-user tracking with zero custom workflows",
        strengths:
          "Immediate signup with pre-built generic templates.",
        consideration:
          "Recurring per-user fees, rigid data structures, and manual workarounds for local business flows.",
      },
    ],
    technologies: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Role-Based Access Control",
      "Authentication",
      "WhatsApp Webhooks",
      "Tailwind CSS",
    ],
    featuredProjectSlugs: [
      "src-chartered-accountants",
      "kp-sales-corporation",
      "apacs-capital",
    ],
    resumeSystemIds: ["rp-04", "rp-02", "rp-01", "rp-03"],
    whyChoosePoints: [
      {
        title: "Proven Domain Systems Built & Documented",
        detail:
          "Practical engineering experience building internal systems including CRM Software for Digital Marketing Agencies and a Smart Attendance Management & Automation System—clearly distinguished from public client websites.",
      },
      {
        title: "Full-Stack Ownership Under One Roof",
        detail:
          "Frontend UX, REST API validation, MongoDB data modeling, and role security engineered coherently without handoff gaps.",
      },
      {
        title: "Honest Security & Maintenance Guidance",
        detail:
          "Clear guidance on access controls, environment secrets, backups, and ongoing maintenance responsibilities—never claiming unrealistic absolute security.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Workflow & Bottleneck Mapping",
        description:
          "Review your current spreadsheets, manual follow-ups, staff roles, and reporting needs to define exact software modules.",
      },
      {
        step: "02",
        title: "Data Schema & RBAC Architecture",
        description:
          "Design MongoDB collections, user permission levels, REST API contracts, and UI wireframes for admin and staff views.",
      },
      {
        step: "03",
        title: "Iterative Module Sprints",
        description:
          "Build and test CRM pipelines, attendance punch-ins, leave approvals, and WhatsApp/webhook notifications in weekly demos.",
      },
      {
        step: "04",
        title: "Role Testing, Deployment & Staff Handover",
        description:
          "Verify permissions, configure database backups, deploy securely, and train your team on daily operation.",
      },
    ],
    pricingGuidance: {
      heading: "How custom CRM & business software projects are scoped",
      summary:
        "Software pricing reflects module complexity, user roles, integrations, and reporting depth. You receive a phase-by-phase build plan after clarifying your workflow requirements.",
      scopeFactors: [
        "Core modules required (Lead CRM, Attendance & Leave, Project/Task tracking, or combined)",
        "User roles, approval hierarchies, and audit-log requirements",
        "Third-party integrations (WhatsApp Cloud/webhooks, email alerts, CSV/PDF exports)",
        "Hosting setup, automated backups, and ongoing support expectations",
      ],
    },
    serviceAreas: SERVICE_AREA_LIST,
    faqs: [
      {
        id: "soft-faq-1",
        question: "How is this different from your Full Stack Development service?",
        answer:
          "Full Stack Development focuses on the technical engineering stack (MERN, REST APIs, databases) for any custom web application. This Software Development service focuses specifically on operational business solutions—custom CRMs, employee attendance systems, agency management tools, and workflow automation.",
      },
      {
        id: "soft-faq-2",
        question: "Can employee attendance software integrate with WhatsApp notifications?",
        answer:
          "Yes. As demonstrated in the Smart Attendance Management & Automation System architecture, leave requests, daily attendance summaries, or lead alerts can trigger structured WhatsApp or webhook notifications alongside an admin dashboard.",
      },
      {
        id: "soft-faq-3",
        question: "Are the CRM and Attendance systems shown here internal engineering systems or client products?",
        answer:
          "Both CRM Software for Digital Marketing Agencies and the Smart Attendance Management & Automation System are documented engineering systems from my portfolio highlights, distinguished transparently from public corporate client websites like SRC Chartered Accountants or KP Sales Corporation.",
      },
      {
        id: "soft-faq-4",
        question: "Who owns the custom software codebase and business database?",
        answer:
          "You retain full ownership of your custom repository, hosting infrastructure, and MongoDB database, with clear role-based access controls and backup guidance documented at handover.",
      },
    ],
    relatedServiceSlugs: [
      "full-stack-development",
      "nextjs-development",
      "seo",
    ],
    relatedBlogSlugs: [
      "website-development-cost-in-kerala",
      "freelance-web-developer-vs-agency-kerala",
      "nextjs-tailwind-component-craft",
    ],
    ctaHeading: "Ready to replace manual spreadsheets with custom software?",
    ctaDescription:
      "Tell me about your team's current bottlenecks—we can scope a focused CRM, attendance tracker, or agency workflow tool.",
    whatsappPrefill:
      "Hello Muhammed, I would like to discuss custom CRM or business software development.",
  },
];

export const deferredServiceDecisions = [
  {
    proposedSlug: "/services/web-development-training",
    status: "Deferred (HTTP 404)",
    reason:
      "Verification against portfolioData.ts confirms Skillmate Digital Marketing Academy (`exp-02`, 2 Months) represents historical teaching experience rather than an active scheduled training program, with no course fees, batch dates, or training offerings listed in `portfolioData.services` or `contactProjectTypes`. Teaching credentials remain accurately highlighted on `/about` without fabricating active training availability.",
    revisitTrigger:
      "Create `/services/web-development-training` only once active enquiry-based mentorship or workshop availability, format details, and intake terms are explicitly confirmed.",
  },
];

export function getServiceLandingBySlug(
  slug: string
): ServiceLandingPageData | undefined {
  return serviceLandingPages.find((item) => item.slug === slug);
}
