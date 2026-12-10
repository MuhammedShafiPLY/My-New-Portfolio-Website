/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO DATA — MUHAMMED SHAFI
 * ============================================================================
 * Edit ONLY this file to update personal information, bio, email, social URLs,
 * services, experience timeline, skills, and projects.
 *
 * HOW TO ADD REAL IMAGES LATER:
 * 1. Drop your image files into `/public/images/` (e.g., `/public/images/project-01.jpg`).
 * 2. Set `imageUrl: "/images/project-01.jpg"` on the corresponding item below.
 * 3. Leave `imageUrl: null` to display the architectural placeholder frame.
 * ============================================================================
 */

export type ProjectCategory = "Web Design" | "E-Commerce" | "Corporate" | "Agency";

export interface ProjectGalleryItem {
  id: string;
  label: string;
  dimensions: string;
  caption: string;
  /** Set to "/images/your-file.jpg" once uploaded to /public/images/ */
  imageUrl: string | null;
}

export interface ProjectItem {
  id: string;
  index: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  tags: string[];
  year: string;
  role: string;
  client: string;
  summary: string;
  featured: boolean;
  /** Set to "/images/project-01.jpg" once uploaded to /public/images/ */
  imageUrl: string | null;
  imagePlaceholder: {
    label: string;
    dimensions: string;
    aspectRatio: string;
  };
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
  caseStudy: {
    overview: string;
    challenge: string;
    solution: string;
    metrics: { label: string; value: string }[];
    gallery: ProjectGalleryItem[];
  };
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  description: string;
  deliverables: string[];
  tools: string[];
  timeline: string;
  iconName:
    | "Code2"
    | "Globe"
    | "Paintbrush"
    | "Smartphone"
    | "Search"
    | "Server";
  accentGradient: string;
  accentGlow: string;
}

export interface EducationItem {
  id: string;
  period: string;
  title: string;
  institution: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface SocialLink {
  name: string;
  handle: string;
  url: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface SkillToolItem {
  id: string;
  name: string;
  proficiency: number;
  color: string;
  iconKey:
    | "react"
    | "nodejs"
    | "mongodb"
    | "express"
    | "wordpress"
    | "javascript"
    | "tailwind"
    | "html5"
    | "css3"
    | "bootstrap"
    | "photoshop"
    | "illustrator";
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName: "Zap" | "Sparkles" | "Smartphone" | "ShieldCheck";
}

export interface BlogArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface BlogPostItem {
  id: string;
  slug: string;
  category: string;
  date: string;
  publishedAt: string;
  readTime: string;
  title: string;
  excerpt: string;
  content: string[];
  tags: string[];
  keyTakeaways: string[];
  sections: BlogArticleSection[];
  relatedServiceIds: string[];
  relatedProjectSlugs: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface ResumeProjectHighlight {
  id: string;
  title: string;
  technologies: string;
  description: string;
}

export const portfolioData = {
  // --------------------------------------------------------------------------
  // 1. PERSONAL IDENTITY & CONTACT
  // --------------------------------------------------------------------------
  personal: {
    name: "Muhammed Shafi",
    firstName: "Muhammed",
    lastName: "Shafi",
    monogram: "MS.",
    logoUrl: "/Logo/logo.png",
    iconUrl: "/Logo/icon.png",
    role: "Full Stack Web Developer | Web Development Trainer",
    tagline: "Designing & Building Digital Experiences That Move.",
    heroSubheading:
      "Results-driven Full Stack Web Developer, Web Development Trainer, and Founder of Zaynlo Advertising Agency — building responsive, scalable React, Next.js, MERN, and WordPress solutions.",
    availability: {
      available: true,
      label: "Available for Work",
      detail: "Open for freelance projects, agency partnerships & web engineering",
    },
    location: "Pattambi, Kerala, India – 679307",
    timezone: "IST (UTC+5:30)",
    email: "muhammedshafiply@gmail.com",
    phone: "+91 790 281 7585",
    shortBio:
      "Results-driven Full Stack Web Developer, Web Development Trainer, and Entrepreneur with hands-on experience in developing responsive, scalable, and business-oriented digital solutions.",
    extendedBio: [
      "Skilled in React.js, Next.js, MERN Stack, WordPress, WooCommerce, and website performance optimization—delivering client-focused builds across agencies, e-commerce, and custom business dashboards.",
      "Experienced in mentoring students, simplifying technical concepts, and managing digital projects. Founder of Zaynlo Advertising Agency, combining technical expertise, leadership, creativity, and business development.",
    ],
    aboutHighlights: [
      "Full Stack & MERN: Building scalable web applications, CRM software, and automation dashboards with React.js, Next.js, Node.js, Express, and MongoDB.",
      "WordPress & WooCommerce: Custom theme & plugin development, Elementor, ACF, SEO-friendly architecture, and Hostinger deployment.",
      "Training & Leadership: Mentoring students in practical web development and leading client project execution at Zaynlo Advertising Agency.",
    ],
    portrait: {
      imageUrl: "/images/image.webp" as string | null,
      placeholderLabel: "Upload Portrait Here — 1086×1448",
      dimensions: "1086×1448",
      caption: "Muhammed Shafi · Full Stack Web Developer & Trainer",
    },
    stats: [
      { label: "Shipped Projects", value: "28+", numeric: 28, suffix: "+" },
      { label: "Tech Stack Mastered", value: "12+", numeric: 12, suffix: "+" },
      { label: "Frame Rate Target", value: "60fps", numeric: 60, suffix: "fps" },
      { label: "Client Satisfaction", value: "100%", numeric: 100, suffix: "%" },
    ],
  },

  // --------------------------------------------------------------------------
  // 2. SOCIAL LINKS
  // --------------------------------------------------------------------------
  socials: [
    {
      name: "GitHub",
      handle: "@MuhammedShafiPLY",
      url: "https://github.com/MuhammedShafiPLY",
    },
    {
      name: "LinkedIn",
      handle: "in/muhammedshafipp",
      url: "https://www.linkedin.com/in/muhammedshafipp",
    },
    {
      name: "Instagram",
      handle: "@sh_._a_fi7",
      url: "https://www.instagram.com/sh_._a_fi7",
    },
    {
      name: "X",
      handle: "@MHD_SHAFI_KPM",
      url: "https://x.com/MHD_SHAFI_KPM",
    },
  ] satisfies SocialLink[],

  // --------------------------------------------------------------------------
  // 3. KINETIC MARQUEE SKILLS & SPECIALTIES
  // --------------------------------------------------------------------------
  marqueeItems: [
    "Editorial Web Design",
    "Front-End Architecture",
    "UI/UX Systems",
    "Framer Motion Choreography",
    "Next.js & React",
    "Tailwind CSS",
    "Interactive Prototypes",
    "Design Engineering",
  ],

  // --------------------------------------------------------------------------
  // 4. PROJECTS (7 Live Client Websites)
  // --------------------------------------------------------------------------
  projectCategories: [
    "All",
    "Agency",
    "Web Design",
    "E-Commerce",
    "Corporate",
  ] as const,

  projects: [
    {
      id: "project-01",
      index: "01",
      slug: "advozo-digital",
      title: "Advozo Digital",
      category: "Agency",
      tags: ["Digital Marketing", "Branding", "WordPress"],
      year: "2026",
      role: "Web Designer & WordPress Developer",
      client: "Advozo Digital, Kerala",
      summary:
        "High-contrast dark-teal agency website built for Advozo Digital featuring bold typography, service highlights, and conversion-focused lead sections.",
      featured: true,
      imageUrl: "/images/projects/advozodigital.png",
      imagePlaceholder: {
        label: "Advozo Digital Screenshot",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Elementor", "Custom CSS", "Responsive UI"],
      liveUrl: "https://advozodigital.com/",
      caseStudy: {
        overview:
          "Advozo Digital needed a bold, modern web presence to showcase branding, SEO, social media marketing, and web development services in Kerala.",
        challenge:
          "Presenting multiple digital marketing services and agency metrics cleanly without overwhelming first-time visitors.",
        solution:
          "Designed a dark emerald-teal hero layout with clear metric cards, scrolling service marquee, and prominent consultation CTAs.",
        metrics: [
          { label: "Agency Projects", value: "240+" },
          { label: "Client Retention", value: "96%" },
          { label: "Mobile Ready", value: "100%" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "Advozo Digital Desktop View",
            dimensions: "1600×1000",
            caption: "Dark-teal agency hero banner, retention stats & service ticker",
            imageUrl: "/images/projects/advozodigital.png",
          },
        ],
      },
    },
    {
      id: "project-02",
      index: "02",
      slug: "nyn-digital",
      title: "NYN Digital",
      category: "Agency",
      tags: ["Performance Marketing", "WordPress", "UI Design"],
      year: "2026",
      role: "Web Designer & Front-End Developer",
      client: "NYN Digital",
      summary:
        "Modern navy-blue performance marketing agency flagship spotlighting ₹10Cr+ revenue impact, 98% client retention, and partner brand logos.",
      featured: true,
      imageUrl: "/images/projects/nyndigital.png",
      imagePlaceholder: {
        label: "NYN Digital Screenshot",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Elementor", "UI/UX", "Speed Optimization"],
      liveUrl: "https://nyndigital.com/",
      caseStudy: {
        overview:
          "NYN Digital required a data-driven agency website focused on predictable sales ecosystems and measurable business growth.",
        challenge:
          "Combining social proof, bold revenue metrics, and team presence above the fold while preserving clarity.",
        solution:
          "Crafted a structured bento hero grid pairing key KPI cards with client trust badges and direct lead-capture actions.",
        metrics: [
          { label: "Revenue Generated", value: "₹10Cr+" },
          { label: "Client Retention", value: "98%" },
          { label: "Niches Served", value: "50+" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "NYN Digital Hero & Metrics",
            dimensions: "1600×1000",
            caption: "Bento KPI cards, team showcase & client logo bar",
            imageUrl: "/images/projects/nyndigital.png",
          },
        ],
      },
    },
    {
      id: "project-03",
      index: "03",
      slug: "artline-constructions",
      title: "Artline Constructions",
      category: "Web Design",
      tags: ["Architecture", "Construction", "WordPress"],
      year: "2026",
      role: "Web Designer & WordPress Developer",
      client: "Artline Constructions",
      summary:
        "Architectural and residential construction showcase blending atmospheric dark-and-gold luxury aesthetics with clear project and service navigation.",
      featured: true,
      imageUrl: "/images/projects/artlineconstructions.png",
      imagePlaceholder: {
        label: "Artline Constructions Screenshot",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Elementor", "Responsive Grid", "SEO"],
      liveUrl: "https://artlineconstructions.com/",
      caseStudy: {
        overview:
          "Artline Constructions needed a refined digital flagship reflecting the craftsmanship of their residential and commercial builds across Kerala.",
        challenge:
          "Highlighting architectural photography without sacrificing readable typography and clear inquiry paths.",
        solution:
          "Built a full-bleed architectural hero paired with warm gold accents, structured project galleries, and quick WhatsApp/contact triggers.",
        metrics: [
          { label: "Visual Focus", value: "Full-Bleed" },
          { label: "Responsive", value: "All Devices" },
          { label: "Inquiry Flow", value: "1-Click" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "Artline Constructions Flagship",
            dimensions: "1600×1000",
            caption: "Full-width architectural hero and dark-gold visual hierarchy",
            imageUrl: "/images/projects/artlineconstructions.png",
          },
        ],
      },
    },
    {
      id: "project-04",
      index: "04",
      slug: "toysgram-ksa",
      title: "Toys Gram KSA",
      category: "E-Commerce",
      tags: ["WooCommerce", "Online Store", "Retail"],
      year: "2026",
      role: "E-Commerce Designer & Developer",
      client: "Toys Gram — Saudi Arabia",
      summary:
        "Vibrant WooCommerce storefront for premium ride-on cars, SUVs, and kids' electric vehicles in Saudi Arabia with age-based browsing.",
      featured: true,
      imageUrl: "/images/projects/toysgram-ksa.png",
      imagePlaceholder: {
        label: "Toys Gram KSA Screenshot",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "WooCommerce", "Elementor", "E-Commerce UI"],
      liveUrl: "https://toysgram-ksa.com/",
      caseStudy: {
        overview:
          "Toys Gram KSA wanted an energetic, trustworthy online toy store tailored for families shopping for ride-on vehicles across Saudi Arabia.",
        challenge:
          "Making large product catalogs easy for parents to browse by age group and vehicle category on mobile and desktop.",
        solution:
          "Designed a bright, playful storefront with clear trust badges, holiday offer banners, and streamlined WooCommerce checkout.",
        metrics: [
          { label: "Platform", value: "WooCommerce" },
          { label: "Browse Flow", value: "By Age" },
          { label: "Checkout", value: "Streamlined" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "Toys Gram KSA Storefront",
            dimensions: "1600×1000",
            caption: "Hero product showcase, trust badges & shop-by-age section",
            imageUrl: "/images/projects/toysgram-ksa.png",
          },
        ],
      },
    },
    {
      id: "project-05",
      index: "05",
      slug: "src-chartered-accountants",
      title: "SRC Chartered Accountants",
      category: "Corporate",
      tags: ["Advisory", "Finance", "WordPress"],
      year: "2026",
      role: "Web Designer & Developer",
      client: "SRC (Shehin & Rasid)",
      summary:
        "Authoritative corporate website for Chartered Accountant services in India covering taxation, GST, audit, compliance, and business advisory.",
      featured: true,
      imageUrl: "/images/projects/shehinandrasid.png",
      imagePlaceholder: {
        label: "SRC Chartered Accountants Screenshot",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Elementor", "Corporate UI", "SEO"],
      liveUrl: "https://shehinandrasid.com/",
      caseStudy: {
        overview:
          "SRC needed a credible, structured online home for startups and enterprises seeking chartered accountancy, audit, and tax advisory.",
        challenge:
          "Communicating broad regulatory and financial expertise cleanly while keeping callback booking effortless.",
        solution:
          "Built a deep-navy corporate interface with sharp lime callback CTAs, clear service menus, and direct phone/WhatsApp access.",
        metrics: [
          { label: "Practice Areas", value: "Tax & Audit" },
          { label: "Callback CTA", value: "Above Fold" },
          { label: "Standards", value: "Global" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "SRC Corporate Home",
            dimensions: "1600×1000",
            caption: "Deep-navy advisory hero with direct callback & service actions",
            imageUrl: "/images/projects/shehinandrasid.png",
          },
        ],
      },
    },
    {
      id: "project-06",
      index: "06",
      slug: "apacs-capital",
      title: "APACS Capital",
      category: "Corporate",
      tags: ["Private Equity", "Finance", "WordPress"],
      year: "2026",
      role: "Web Designer & Developer",
      client: "APACS Capital",
      summary:
        "Executive digital presence for an alternative investment firm focused on private equity, private credit, and private capital solutions.",
      featured: true,
      imageUrl: "/images/projects/apacscapital.png",
      imagePlaceholder: {
        label: "APACS Capital Screenshot",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Elementor", "Minimal UI", "Responsive"],
      liveUrl: "https://apacscapital.com/",
      caseStudy: {
        overview:
          "APACS Capital sought an understated, institutional web design aligned with private equity and private credit investors.",
        challenge:
          "Conveying trust and financial seriousness through restrained typography, spacing, and color discipline.",
        solution:
          "Designed a dark-slate and muted-gold editorial layout with concise positioning statements and streamlined quote/contact navigation.",
        metrics: [
          { label: "Focus", value: "Private Capital" },
          { label: "Visual Tone", value: "Institutional" },
          { label: "Navigation", value: "Focused" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "APACS Capital Hero",
            dimensions: "1600×1000",
            caption: "Dark slate and gold institutional investment hero",
            imageUrl: "/images/projects/apacscapital.png",
          },
        ],
      },
    },
    {
      id: "project-07",
      index: "07",
      slug: "zafron-resto",
      title: "Zafron Resto",
      category: "Web Design",
      tags: ["Hospitality", "Restaurant", "WordPress"],
      year: "2026",
      role: "Web Designer & WordPress Developer",
      client: "Zafron Restaurant",
      summary:
        "Refined crimson-and-white restaurant website showcasing signature dishes, brand storytelling, multi-location details, and table booking.",
      featured: true,
      imageUrl: "/images/projects/zafronresto.png",
      imagePlaceholder: {
        label: "Zafron Resto Screenshot",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Elementor", "Hospitality UI", "Reservations"],
      liveUrl: "https://zafronresto.in/",
      caseStudy: {
        overview:
          "Zafron Resto wanted an inviting, upscale dining website highlighting culinary craft and simplifying table reservations.",
        challenge:
          "Showcasing rich food imagery while keeping navigation minimal and reservation actions immediately accessible.",
        solution:
          "Paired crisp white negative space and saffron-crimson typography with isolated dish visuals and direct reservation triggers.",
        metrics: [
          { label: "Booking", value: "Book a Table" },
          { label: "Menu Focus", value: "Signature Dishes" },
          { label: "Aesthetic", value: "Luxury Dining" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "Zafron Resto Showcase",
            dimensions: "1600×1000",
            caption: "Minimalist luxury dining hero with signature dish presentation",
            imageUrl: "/images/projects/zafronresto.png",
          },
        ],
      },
    },
    {
      id: "project-08",
      index: "08",
      slug: "kp-sales-corporation",
      title: "KP Sales Corporation",
      category: "Corporate",
      tags: ["Industrial", "Furniture", "Wholesale"],
      year: "2025",
      role: "Web Developer",
      client: "KP Sales Corporation",
      summary:
        "Exporter and wholesaler of furniture and industrial engineering materials with structured product catalogs and B2B inquiry flows.",
      featured: false,
      imageUrl: "/images/projects/kpsales.webp",
      imagePlaceholder: {
        label: "KP Sales Corporation",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Elementor", "Responsive UI", "SEO"],
      liveUrl: "https://kpsalescorporation.com/",
      caseStudy: {
        overview:
          "Built a structured corporate export catalog for KP Sales Corporation highlighting industrial materials and furniture lines.",
        challenge:
          "Organizing wide B2B product categories so international buyers can locate specs and request quotes rapidly.",
        solution:
          "Implemented clean category navigation, mobile-friendly product views, and instant contact triggers.",
        metrics: [
          { label: "Focus", value: "B2B Export" },
          { label: "Responsive", value: "100%" },
          { label: "SEO", value: "Optimized" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "KP Sales Corporation",
            dimensions: "1600×1000",
            caption: "Corporate catalog homepage",
            imageUrl: "/images/projects/kpsales.webp",
          },
        ],
      },
    },
    {
      id: "project-09",
      index: "09",
      slug: "mehab-studio",
      title: "Mehab Studio",
      category: "E-Commerce",
      tags: ["Construction", "Steel Doors", "Retail"],
      year: "2025",
      role: "Web Developer",
      client: "Mehab Studio",
      summary:
        "Wholesaler and dealer of steel doors and construction materials with clean catalog browsing and dealer inquiry channels.",
      featured: false,
      imageUrl: "/images/projects/mehab.webp",
      imagePlaceholder: {
        label: "Mehab Studio",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Elementor", "Catalog UI", "SEO"],
      liveUrl: "https://mehab.online/",
      caseStudy: {
        overview:
          "Digital storefront and dealer showcase for Mehab Studio's steel door and construction material collections.",
        challenge:
          "Presenting durable product specifications clearly across desktop and mobile shoppers.",
        solution:
          "Designed high-contrast product showcases with direct dealer inquiry links.",
        metrics: [
          { label: "Industry", value: "Construction" },
          { label: "Catalog", value: "Filterable" },
          { label: "Speed", value: "Fast Load" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "Mehab Studio",
            dimensions: "1600×1000",
            caption: "Steel doors & construction product showcase",
            imageUrl: "/images/projects/mehab.webp",
          },
        ],
      },
    },
    {
      id: "project-10",
      index: "10",
      slug: "gsi-genius-spark",
      title: "GSI (Genius Spark)",
      category: "Web Design",
      tags: ["Education", "Consultancy", "Training"],
      year: "2025",
      role: "Web Developer",
      client: "Genius Spark International",
      summary:
        "Educational consultancy and career training institution platform featuring course overviews and student admission inquiries.",
      featured: false,
      imageUrl: "/images/projects/gsi.webp",
      imagePlaceholder: {
        label: "GSI Genius Spark",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Elementor", "Lead Forms", "SEO"],
      liveUrl: "https://geniussparkinternational.com/",
      caseStudy: {
        overview:
          "Created an informative consultancy portal for Genius Spark International to guide students through international programs.",
        challenge:
          "Making multiple training programs and counseling services easy to scan for prospective students.",
        solution:
          "Built clear course cards, trust highlights, and quick inquiry forms.",
        metrics: [
          { label: "Sector", value: "Education" },
          { label: "Lead Flow", value: "Optimized" },
          { label: "Mobile", value: "Responsive" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "GSI Genius Spark",
            dimensions: "1600×1000",
            caption: "Consultancy landing & course highlights",
            imageUrl: "/images/projects/gsi.webp",
          },
        ],
      },
    },
    {
      id: "project-11",
      index: "11",
      slug: "af-design-institute",
      title: "AF Design",
      category: "Web Design",
      tags: ["Design Institute", "Education", "Creative"],
      year: "2025",
      role: "Web Developer",
      client: "AF Design Institute",
      summary:
        "Design institute website offering creative education and training programs with visual course previews and admissions CTA.",
      featured: false,
      imageUrl: "/images/projects/afdesing.webp",
      imagePlaceholder: {
        label: "AF Design",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Elementor", "Responsive UI"],
      liveUrl: "https://afdesigninstitute.com/",
      caseStudy: {
        overview:
          "Website built for AF Design Institute showcasing creative design programs and student portfolio culture.",
        challenge:
          "Balancing creative flair with structured academic course details.",
        solution:
          "Delivered a visually expressive layout with clean syllabus summaries and admission links.",
        metrics: [
          { label: "Focus", value: "Design Ed" },
          { label: "UI", value: "Custom" },
          { label: "Mobile", value: "100%" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "AF Design",
            dimensions: "1600×1000",
            caption: "Design institute showcase",
            imageUrl: "/images/projects/afdesing.webp",
          },
        ],
      },
    },
    {
      id: "project-12",
      index: "12",
      slug: "castle-solutions",
      title: "Castle Solutions",
      category: "Corporate",
      tags: ["Engineering", "IT Solutions", "Corporate"],
      year: "2025",
      role: "Web Developer",
      client: "Castle Solutions",
      summary:
        "Corporate website for a provider of engineering, IT, and digital media solutions.",
      featured: false,
      imageUrl: "/images/projects/castlesolutions.webp",
      imagePlaceholder: {
        label: "Castle Solutions",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Elementor", "Corporate UI"],
      liveUrl: "https://castlesolutions.in/",
      caseStudy: {
        overview:
          "Corporate presence built for Castle Solutions covering IT and engineering services.",
        challenge:
          "Unifying engineering and digital service lines under one clean brand site.",
        solution:
          "Structured service blocks with fast contact pathways.",
        metrics: [
          { label: "Sector", value: "IT & Eng" },
          { label: "UX", value: "Streamlined" },
          { label: "Responsive", value: "Yes" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "Castle Solutions",
            dimensions: "1600×1000",
            caption: "Castle Solutions homepage",
            imageUrl: "/images/projects/castlesolutions.webp",
          },
        ],
      },
    },
    {
      id: "project-13",
      index: "13",
      slug: "flybeyond-holidays",
      title: "FlyBeyond Holidays",
      category: "Web Design",
      tags: ["Travel", "Tourism", "Packages"],
      year: "2025",
      role: "Web Developer",
      client: "FlyBeyond Holidays",
      summary:
        "Travel agency and tour operator platform showcasing curated holiday packages and destination itineraries.",
      featured: false,
      imageUrl: "/images/projects/flybeyond.webp",
      imagePlaceholder: {
        label: "FlyBeyond Holidays",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Elementor", "Travel UI", "SEO"],
      liveUrl: "https://flybeyondholidays.com/",
      caseStudy: {
        overview:
          "Vibrant travel portal highlighting domestic and international holiday packages for FlyBeyond Holidays.",
        challenge:
          "Inspiring travelers visually while keeping package inquiries one click away.",
        solution:
          "Created destination-led cards with instant WhatsApp and callback actions.",
        metrics: [
          { label: "Industry", value: "Travel" },
          { label: "Packages", value: "Featured" },
          { label: "Booking", value: "Direct" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "FlyBeyond Holidays",
            dimensions: "1600×1000",
            caption: "Holiday package showcase",
            imageUrl: "/images/projects/flybeyond.webp",
          },
        ],
      },
    },
    {
      id: "project-14",
      index: "14",
      slug: "ponnus-gold",
      title: "Ponnus Gold",
      category: "E-Commerce",
      tags: ["Jewelry", "WooCommerce", "WhatsApp Integration"],
      year: "2025",
      role: "E-Commerce Developer",
      client: "Ponnus Gold",
      summary:
        "Functional e-commerce website with product WhatsApp integration for a jewelry and metal retailer.",
      featured: false,
      imageUrl: "/images/projects/ponnusgold.webp",
      imagePlaceholder: {
        label: "Ponnus Gold",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "WooCommerce", "WhatsApp API", "UI Design"],
      liveUrl: "https://ponnusgold.com/",
      caseStudy: {
        overview:
          "Online store built for Ponnus Gold combining product browsing with instant WhatsApp ordering.",
        challenge:
          "Enabling customers to inquire directly about specific jewelry items seamlessly.",
        solution:
          "Integrated per-product WhatsApp actions alongside clean category filtering.",
        metrics: [
          { label: "Store", value: "WooCommerce" },
          { label: "Ordering", value: "WhatsApp" },
          { label: "Mobile", value: "Optimized" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "Ponnus Gold",
            dimensions: "1600×1000",
            caption: "Jewelry e-commerce storefront",
            imageUrl: "/images/projects/ponnusgold.webp",
          },
        ],
      },
    },
    {
      id: "project-15",
      index: "15",
      slug: "voxar-interior",
      title: "Voxar Interior",
      category: "Web Design",
      tags: ["Interior Design", "Furniture", "Architecture"],
      year: "2025",
      role: "Web Developer",
      client: "Voxar Interior",
      summary:
        "Showcase website for a manufacturer and provider of custom interior and exterior furniture solutions.",
      featured: false,
      imageUrl: "/images/projects/voxar.webp",
      imagePlaceholder: {
        label: "Voxar Interior",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Elementor", "Gallery UI"],
      liveUrl: "https://voxarinterior.com/",
      caseStudy: {
        overview:
          "Designed a modern interior & furniture showcase for Voxar Interior.",
        challenge:
          "Highlighting bespoke furniture finishes cleanly on all viewports.",
        solution:
          "Crafted clean spatial galleries and direct consultation CTAs.",
        metrics: [
          { label: "Focus", value: "Interiors" },
          { label: "Layout", value: "Responsive" },
          { label: "Speed", value: "Fast" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "Voxar Interior",
            dimensions: "1600×1000",
            caption: "Interior design showcase",
            imageUrl: "/images/projects/voxar.webp",
          },
        ],
      },
    },
    {
      id: "project-16",
      index: "16",
      slug: "briphoenix",
      title: "Briphoenix",
      category: "Corporate",
      tags: ["IT", "Consultancy", "Technical Services"],
      year: "2025",
      role: "Web Developer",
      client: "Briphoenix",
      summary:
        "Professional services website for a company involved in scientific, technical, and IT consultancy activities.",
      featured: false,
      imageUrl: "/images/projects/briphonix.webp",
      imagePlaceholder: {
        label: "Briphoenix",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Elementor", "Corporate UI"],
      liveUrl: "https://briphoenix.com/",
      caseStudy: {
        overview:
          "Built a structured technical consultancy site for Briphoenix.",
        challenge:
          "Communicating scientific and technical services with clarity.",
        solution:
          "Organized capability blocks and clear client contact routes.",
        metrics: [
          { label: "Sector", value: "Tech Advisory" },
          { label: "UX", value: "Clean" },
          { label: "Mobile", value: "100%" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "Briphoenix",
            dimensions: "1600×1000",
            caption: "Briphoenix corporate website",
            imageUrl: "/images/projects/briphonix.webp",
          },
        ],
      },
    },
    {
      id: "project-17",
      index: "17",
      slug: "girafics",
      title: "Girafics",
      category: "Agency",
      tags: ["Creative Agency", "Graphics", "Media"],
      year: "2025",
      role: "Web Developer",
      client: "Girafics UAE",
      summary:
        "Creative agency website built for a UAE-based studio specializing in graphic design, branding, and media services.",
      featured: false,
      imageUrl: "/images/projects/girafics.webp",
      imagePlaceholder: {
        label: "Girafics",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Elementor", "Agency UI"],
      liveUrl: "https://girafics.ae/",
      caseStudy: {
        overview:
          "Creative agency web presence for Girafics showcasing branding and media campaigns.",
        challenge:
          "Expressing creative energy while keeping navigation simple.",
        solution:
          "Built a bold visual showcase with fast portfolio browsing.",
        metrics: [
          { label: "Region", value: "UAE" },
          { label: "Focus", value: "Creative Media" },
          { label: "Responsive", value: "Yes" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "Girafics",
            dimensions: "1600×1000",
            caption: "Creative agency homepage",
            imageUrl: "/images/projects/girafics.webp",
          },
        ],
      },
    },
    {
      id: "project-18",
      index: "18",
      slug: "textora",
      title: "Textora",
      category: "Corporate",
      tags: ["Business", "Services", "Web Design"],
      year: "2025",
      role: "Web Developer",
      client: "Textora",
      summary:
        "Modern business website delivering clean service positioning and responsive brand presentation.",
      featured: false,
      imageUrl: "/images/projects/textora.webp",
      imagePlaceholder: {
        label: "Textora",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Elementor", "SEO"],
      liveUrl: "https://textora.in/",
      caseStudy: {
        overview:
          "Corporate website built for Textora highlighting business offerings and contact workflows.",
        challenge:
          "Structuring service information concisely across devices.",
        solution:
          "Clean multi-section WordPress layout with responsive typography.",
        metrics: [
          { label: "Performance", value: "Optimized" },
          { label: "Layout", value: "Modular" },
          { label: "SEO", value: "Configured" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "Textora",
            dimensions: "1600×1000",
            caption: "Textora homepage",
            imageUrl: "/images/projects/textora.webp",
          },
        ],
      },
    },
    {
      id: "project-19",
      index: "19",
      slug: "swasthya-ayurvedic",
      title: "Swasthya Ayurvedic",
      category: "Web Design",
      tags: ["Healthcare", "Ayurveda", "Clinic"],
      year: "2025",
      role: "Web Developer",
      client: "Swasthya Ayurvedic",
      summary:
        "Holistic Ayurvedic hospital and clinic website showcasing wellness treatments and appointment booking.",
      featured: false,
      imageUrl: "/images/projects/swasthya.webp",
      imagePlaceholder: {
        label: "Swasthya Ayurvedic",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Elementor", "Healthcare UI"],
      liveUrl: "https://swasthyaayurvedic.com/",
      caseStudy: {
        overview:
          "Calm, welcoming healthcare website for Swasthya Ayurvedic clinic and treatment center.",
        challenge:
          "Making treatment categories and doctor consultations accessible for patients.",
        solution:
          "Designed a serene palette with clear treatment breakdowns and booking actions.",
        metrics: [
          { label: "Sector", value: "Healthcare" },
          { label: "Booking", value: "Online" },
          { label: "Mobile", value: "100%" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "Swasthya Ayurvedic",
            dimensions: "1600×1000",
            caption: "Ayurvedic clinic homepage",
            imageUrl: "/images/projects/swasthya.webp",
          },
        ],
      },
    },
    {
      id: "project-20",
      index: "20",
      slug: "teachers-group",
      title: "Teachers Group",
      category: "Web Design",
      tags: ["Education", "Community", "Platform"],
      year: "2025",
      role: "Web Developer",
      client: "Teachers Group",
      summary:
        "Professional learning community and networking platform tailored for educators.",
      featured: false,
      imageUrl: "/images/projects/teachers.webp",
      imagePlaceholder: {
        label: "Teachers Group",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Community UI", "Responsive"],
      liveUrl: "https://teachersgroup.in/",
      caseStudy: {
        overview:
          "Web platform connecting educators across programs and community initiatives.",
        challenge:
          "Organizing community resources clearly for easy navigation.",
        solution:
          "Clean section architecture with intuitive member entry points.",
        metrics: [
          { label: "Audience", value: "Educators" },
          { label: "Access", value: "Open Web" },
          { label: "UX", value: "Clear" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "Teachers Group",
            dimensions: "1600×1000",
            caption: "Educator community platform",
            imageUrl: "/images/projects/teachers.webp",
          },
        ],
      },
    },
    {
      id: "project-21",
      index: "21",
      slug: "zarva-fashion",
      title: "Zarva Fashion",
      category: "E-Commerce",
      tags: ["Fashion", "Jewelry", "WooCommerce"],
      year: "2025",
      role: "E-Commerce Developer",
      client: "Zarva",
      summary:
        "Online e-commerce store for fashion, jewelry, and lifestyle accessories.",
      featured: false,
      imageUrl: "/images/projects/zarva.webp",
      imagePlaceholder: {
        label: "Zarva Fashion",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "WooCommerce", "Fashion UI"],
      liveUrl: "https://zarva.in/",
      caseStudy: {
        overview:
          "Built a stylish online store for Zarva covering fashion and jewelry collections.",
        challenge:
          "Creating a mobile-first shopping flow for visual lifestyle products.",
        solution:
          "Clean product grids, quick-view details, and smooth WooCommerce cart.",
        metrics: [
          { label: "Platform", value: "WooCommerce" },
          { label: "Category", value: "Fashion" },
          { label: "Mobile", value: "First" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "Zarva Fashion",
            dimensions: "1600×1000",
            caption: "Fashion & jewelry storefront",
            imageUrl: "/images/projects/zarva.webp",
          },
        ],
      },
    },
    {
      id: "project-22",
      index: "22",
      slug: "bassys-technologies",
      title: "Bassys Technologies",
      category: "Agency",
      tags: ["IT Company", "Digital Marketing", "SEO"],
      year: "2025",
      role: "Web Developer",
      client: "BASSYS Technologies",
      summary:
        "IT and digital marketing company flagship offering SEO, branding, and custom web development.",
      featured: false,
      imageUrl: "/images/projects/bassys.webp",
      imagePlaceholder: {
        label: "Bassys Technologies",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Technical SEO", "UI/UX", "Performance"],
      liveUrl: "https://bassystech.com/",
      caseStudy: {
        overview:
          "Agency site for BASSYS Technologies showcasing full-suite IT, web, and marketing capabilities.",
        challenge:
          "Communicating multidisciplinary technology and marketing services clearly.",
        solution:
          "Developed clean service sections, portfolio previews, and SEO-optimized pages.",
        metrics: [
          { label: "Focus", value: "IT & Growth" },
          { label: "SEO", value: "Technical" },
          { label: "Responsive", value: "100%" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "Bassys Technologies",
            dimensions: "1600×1000",
            caption: "BASSYS Technologies corporate flagship",
            imageUrl: "/images/projects/bassys.webp",
          },
        ],
      },
    },
    {
      id: "project-23",
      index: "23",
      slug: "sijin-koovallor",
      title: "Sijin Koovallor",
      category: "Web Design",
      tags: ["Portfolio", "Personal Brand", "UI Design"],
      year: "2025",
      role: "Web Designer & Developer",
      client: "Sijin Koovallor",
      summary:
        "Clean personal portfolio website highlighting professional work, biography, and contact channels.",
      featured: false,
      imageUrl: "/images/projects/sijin.webp",
      imagePlaceholder: {
        label: "Sijin Koovallor",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["React", "Tailwind CSS", "Responsive UI"],
      caseStudy: {
        overview:
          "Bespoke personal portfolio built to spotlight creative work and career milestones.",
        challenge:
          "Keeping personal storytelling concise and visually memorable.",
        solution:
          "Crafted a focused single-flow layout with bold typography.",
        metrics: [
          { label: "Type", value: "Portfolio" },
          { label: "Layout", value: "Editorial" },
          { label: "Speed", value: "Instant" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "Sijin Koovallor",
            dimensions: "1600×1000",
            caption: "Personal portfolio layout",
            imageUrl: "/images/projects/sijin.webp",
          },
        ],
      },
    },
    {
      id: "project-24",
      index: "24",
      slug: "webstackers",
      title: "WebStackers",
      category: "Agency",
      tags: ["Web Development", "IT Services", "Agency"],
      year: "2025",
      role: "Web Developer",
      client: "WebStackers",
      summary:
        "Web development and IT services agency website built with sharp service breakdowns and lead capture.",
      featured: false,
      imageUrl: "/images/projects/webstackers.webp",
      imagePlaceholder: {
        label: "WebStackers",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Elementor", "Custom CSS"],
      liveUrl: "https://webstackers.net/",
      caseStudy: {
        overview:
          "Website built for WebStackers detailing custom web development and IT offerings.",
        challenge:
          "Presenting technical stacks cleanly for non-technical clients.",
        solution:
          "Clear service cards paired with direct consultation triggers.",
        metrics: [
          { label: "Sector", value: "Web & IT" },
          { label: "Design", value: "Modern" },
          { label: "Mobile", value: "Ready" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "WebStackers",
            dimensions: "1600×1000",
            caption: "WebStackers agency site",
            imageUrl: "/images/projects/webstackers.webp",
          },
        ],
      },
    },
    {
      id: "project-25",
      index: "25",
      slug: "istp-digital",
      title: "ISTP Digital",
      category: "Web Design",
      tags: ["Education", "IT Training", "Digital Marketing"],
      year: "2025",
      role: "Web Developer",
      client: "ISTP Digital",
      summary:
        "Training institute platform for software testing and digital marketing programs.",
      featured: false,
      imageUrl: "/images/projects/istp.webp",
      imagePlaceholder: {
        label: "ISTP Digital",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "Elementor", "SEO", "Lead Forms"],
      liveUrl: "https://istpdigital.com/",
      caseStudy: {
        overview:
          "Educational website for ISTP Digital showcasing software testing and marketing bootcamps.",
        challenge:
          "Highlighting curriculum tracks and placement outcomes cleanly.",
        solution:
          "Built modular syllabus sections and enrollment inquiry forms.",
        metrics: [
          { label: "Domain", value: "IT Training" },
          { label: "Inquiries", value: "Streamlined" },
          { label: "SEO", value: "Ready" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "ISTP Digital",
            dimensions: "1600×1000",
            caption: "Training institute homepage",
            imageUrl: "/images/projects/istp.webp",
          },
        ],
      },
    },
    {
      id: "project-26",
      index: "26",
      slug: "nuvia-boutique",
      title: "Nuvia Boutique",
      category: "E-Commerce",
      tags: ["Fashion", "Boutique", "Retail"],
      year: "2025",
      role: "E-Commerce Developer",
      client: "Nuvia Boutique",
      summary:
        "Fashion boutique and lifestyle e-commerce storefront with curated seasonal collections.",
      featured: false,
      imageUrl: "/images/projects/nuvia.webp",
      imagePlaceholder: {
        label: "Nuvia Boutique",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "WooCommerce", "Fashion UI"],
      liveUrl: "https://nuviaboutiq.com/",
      caseStudy: {
        overview:
          "Boutique online storefront crafted for Nuvia's curated apparel collections.",
        challenge:
          "Delivering an editorial boutique feel with fast mobile shopping.",
        solution:
          "Clean lookbook grid integrated with WooCommerce product pages.",
        metrics: [
          { label: "Store", value: "WooCommerce" },
          { label: "Focus", value: "Boutique" },
          { label: "Mobile", value: "100%" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "Nuvia Boutique",
            dimensions: "1600×1000",
            caption: "Boutique storefront layout",
            imageUrl: "/images/projects/nuvia.webp",
          },
        ],
      },
    },
    {
      id: "project-27",
      index: "27",
      slug: "muhammed-shafi-2025",
      title: "Muhammed Shafi (2025)",
      category: "Web Design",
      tags: ["Portfolio", "React", "Full Stack"],
      year: "2025",
      role: "Full Stack Developer",
      client: "Personal Portfolio",
      summary:
        "2025 personal developer portfolio built with React, Framer Motion, and Tailwind CSS.",
      featured: false,
      imageUrl: "/images/projects/shafi.webp",
      imagePlaceholder: {
        label: "Muhammed Shafi 2025 Portfolio",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
      liveUrl: "https://muhammedshafik.com",
      caseStudy: {
        overview:
          "Previous personal portfolio highlighting full-stack MERN and WordPress builds.",
        challenge:
          "Showcasing 20+ client sites alongside skills, experience, and contact flows.",
        solution:
          "Engineered a smooth motion-driven React portfolio.",
        metrics: [
          { label: "Stack", value: "React + Vite" },
          { label: "Projects", value: "21+" },
          { label: "Motion", value: "Framer" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "Muhammed Shafi 2025",
            dimensions: "1600×1000",
            caption: "2025 developer portfolio",
            imageUrl: "/images/projects/shafi.webp",
          },
        ],
      },
    },
    {
      id: "project-28",
      index: "28",
      slug: "huelux-online",
      title: "Huelux Online",
      category: "E-Commerce",
      tags: ["Lighting", "Design", "Retail"],
      year: "2025",
      role: "Web Developer",
      client: "Huelux",
      summary:
        "Modern retail and design storefront focused on contemporary lighting and lifestyle solutions.",
      featured: false,
      imageUrl: "/images/projects/huelux.webp",
      imagePlaceholder: {
        label: "Huelux Online",
        dimensions: "1600×1000",
        aspectRatio: "16/10",
      },
      techStack: ["WordPress", "WooCommerce", "Product UI"],
      liveUrl: "https://huelux.online",
      caseStudy: {
        overview:
          "Clean retail showcase built for Huelux Online's lighting and design catalog.",
        challenge:
          "Highlighting product ambience cleanly with smooth category browsing.",
        solution:
          "Built a crisp responsive storefront with clear product specifications.",
        metrics: [
          { label: "Sector", value: "Lighting" },
          { label: "Store", value: "Online" },
          { label: "Mobile", value: "Ready" },
        ],
        gallery: [
          {
            id: "g-1",
            label: "Huelux Online",
            dimensions: "1600×1000",
            caption: "Huelux storefront showcase",
            imageUrl: "/images/projects/huelux.webp",
          },
        ],
      },
    },
  ] satisfies ProjectItem[],

  // --------------------------------------------------------------------------
  // 5. SERVICES & CAPABILITIES (6 Real Services — Top 3 Shown on Homepage)
  // --------------------------------------------------------------------------
  services: [
    {
      id: "service-01",
      index: "01",
      title: "Full Stack Development",
      shortDescription:
        "Building scalable web applications from scratch using the MERN Stack (MongoDB, Express, React, Node.js).",
      description:
        "Building scalable web applications from scratch using the MERN Stack (MongoDB, Express, React, Node.js)—complete with clean architecture, authentication, and fast responsive UI.",
      deliverables: [
        "React & Next.js Front-End Architecture",
        "Node.js & Express Backend Services",
        "MongoDB Database Schema & Queries",
        "Production Deployment & Optimization",
      ],
      tools: ["React.js", "Node.js", "MongoDB", "Express"],
      timeline: "3 – 6 Weeks",
      iconName: "Code2",
      accentGradient: "from-blue-400 to-blue-600",
      accentGlow: "rgba(59, 130, 246, 0.25)",
    },
    {
      id: "service-02",
      index: "02",
      title: "WordPress Development",
      shortDescription:
        "Custom theme development, plugin integration, and performance optimization for CMS-based websites.",
      description:
        "Custom WordPress development, Elementor & WooCommerce builds, plugin integration, and performance optimization for fast, manageable CMS-based business websites.",
      deliverables: [
        "Custom WordPress Theme & Layout Build",
        "Elementor & WooCommerce Setup",
        "Plugin Integration & Security Hardening",
        "Core Web Vitals & Speed Tuning",
      ],
      tools: ["WordPress", "Elementor", "WooCommerce", "Custom CSS"],
      timeline: "1 – 3 Weeks",
      iconName: "Globe",
      accentGradient: "from-blue-600 to-cyan-400",
      accentGlow: "rgba(14, 165, 233, 0.25)",
    },
    {
      id: "service-03",
      index: "03",
      title: "UI/UX Implementation",
      shortDescription:
        "Translating complex design wireframes into responsive, interactive, and pixel-perfect code interfaces.",
      description:
        "Translating Figma and Adobe design wireframes into responsive, interactive, and pixel-perfect front-end interfaces with smooth micro-interactions.",
      deliverables: [
        "Pixel-Perfect Design-to-Code Build",
        "Reusable UI Component Systems",
        "Smooth Framer Motion Interactions",
        "Cross-Browser Consistency QA",
      ],
      tools: ["Tailwind CSS", "JavaScript", "Framer Motion", "Figma"],
      timeline: "1 – 3 Weeks",
      iconName: "Paintbrush",
      accentGradient: "from-purple-500 to-pink-500",
      accentGlow: "rgba(168, 85, 247, 0.25)",
    },
    {
      id: "service-04",
      index: "04",
      title: "Responsive Web Design",
      shortDescription:
        "Creating fluid layouts that work flawlessly across all devices, from mobile phones to large desktop screens.",
      description:
        "Creating fluid, mobile-first layouts and adaptive grids that look sharp and operate smoothly across smartphones, tablets, laptops, and widescreens.",
      deliverables: [
        "Mobile-First Fluid Grid Architecture",
        "Touch-Friendly Navigation & Controls",
        "Responsive Typography & Media Scaling",
        "Multi-Device Testing & Polish",
      ],
      tools: ["HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
      timeline: "1 – 2 Weeks",
      iconName: "Smartphone",
      accentGradient: "from-green-400 to-green-600",
      accentGlow: "rgba(34, 197, 94, 0.25)",
    },
    {
      id: "service-05",
      index: "05",
      title: "SEO Optimization",
      shortDescription:
        "Implementing technical SEO best practices to ensure your website ranks higher and loads faster.",
      description:
        "Implementing technical SEO best practices—semantic markup, metadata structure, sitemaps, schema, and Core Web Vitals optimization—to boost visibility and speed.",
      deliverables: [
        "Technical SEO & Metadata Audit",
        "Semantic HTML & Schema Markup",
        "Image & Asset Performance Tuning",
        "Search Console & Sitemap Setup",
      ],
      tools: ["Technical SEO", "Core Web Vitals", "Semantic HTML", "Analytics"],
      timeline: "1 – 2 Weeks",
      iconName: "Search",
      accentGradient: "from-orange-400 to-red-500",
      accentGlow: "rgba(249, 115, 22, 0.25)",
    },
    {
      id: "service-06",
      index: "06",
      title: "Backend API Integration",
      shortDescription:
        "Developing robust RESTful APIs and integrating third-party services for seamless data flow.",
      description:
        "Developing robust RESTful APIs with Node.js and Express and integrating third-party services, payment gateways, and CMS endpoints for seamless data flow.",
      deliverables: [
        "RESTful API Design & Endpoints",
        "Database Integration & Validation",
        "Third-Party Webhook & Service Integration",
        "Authentication & Error Handling",
      ],
      tools: ["Node.js", "Express", "MongoDB", "REST APIs"],
      timeline: "2 – 4 Weeks",
      iconName: "Server",
      accentGradient: "from-yellow-400 to-orange-500",
      accentGlow: "rgba(245, 158, 11, 0.25)",
    },
  ] satisfies ServiceItem[],

  // --------------------------------------------------------------------------
  // 6. PROCESS WORKFLOW (Services Page)
  // --------------------------------------------------------------------------
  processSteps: [
    {
      index: "01",
      title: "Discover",
      subtitle: "Clarity & Direction",
      description:
        "Deep-dive into your goals, audience, and competitive landscape to define a sharp creative and technical strategy.",
    },
    {
      index: "02",
      title: "Design",
      subtitle: "Editorial Architecture",
      description:
        "Establish typographic scale, grid systems, luminous visual language, and interactive prototypes before writing production code.",
    },
    {
      index: "03",
      title: "Develop",
      subtitle: "Precision Engineering",
      description:
        "Build modular Next.js & Tailwind components layered with 60fps Framer Motion interactions and silky Lenis scrolling.",
    },
    {
      index: "04",
      title: "Launch",
      subtitle: "Polish & Performance",
      description:
        "Rigorous cross-device QA, accessibility verification, Lighthouse optimization, and smooth deployment.",
    },
  ] satisfies ProcessStep[],

  // --------------------------------------------------------------------------
  // 7. EXPERIENCE, EDUCATION & RESUME DETAILS (About Page)
  // --------------------------------------------------------------------------
  experience: [
    {
      id: "exp-01",
      period: "Present",
      role: "Founder & Web Developer",
      company: "Zaynlo Advertising Agency",
      location: "Kerala, India",
      description:
        "Combining technical expertise, creative strategy, and business development to lead web and digital solution projects across multiple industries.",
      highlights: [
        "Leading web development and digital solution projects for businesses across multiple industries",
        "Developing responsive websites and customized web applications using modern technologies",
        "Managing client requirements, project planning, execution, and delivery",
        "Implementing SEO-friendly website architecture and performance optimization",
        "Coordinating creative strategies, digital marketing initiatives, and business development",
        "Building strong professional relationships with clients and team members",
      ],
    },
    {
      id: "exp-02",
      period: "2 Months",
      role: "Web Development Trainer",
      company: "Skillmate Digital Marketing Academy",
      location: "Kerala, India",
      description:
        "Delivered hands-on web development training and individual mentorship to digital marketing students.",
      highlights: [
        "Delivered practical web development training to digital marketing students",
        "Simplified technical concepts through interactive and hands-on learning sessions",
        "Guided students in developing responsive websites and professional portfolios",
        "Provided individual mentorship, technical assistance, and constructive feedback",
        "Created a supportive learning environment and maintained strong relationships with students and management",
        "Encouraged practical problem-solving, creativity, and independent learning",
      ],
    },
    {
      id: "exp-03",
      period: "2025 – 2026",
      role: "Web Developer",
      company: "BASSYS Technologies",
      location: "Kerala, India",
      description:
        "Designed, developed, and maintained responsive, business-oriented websites with custom WordPress solutions and technical SEO.",
      highlights: [
        "Designed, developed, and maintained responsive, business-oriented websites",
        "Customized WordPress themes, plugins, and website functionalities based on client requirements",
        "Implemented SEO best practices and website performance optimization techniques",
        "Managed website troubleshooting, maintenance, hosting, and deployment",
        "Collaborated with design and development teams to deliver user-focused digital solutions",
      ],
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      id: "edu-01",
      period: "2024 – 2025",
      title: "Diploma in MEAN & MERN Stack Development",
      institution: "Addon Career Platform Pvt. Ltd.",
      description:
        "Comprehensive training in full-stack JavaScript engineering covering MongoDB, Express.js, React.js, Angular, and Node.js.",
    },
    {
      id: "edu-02",
      period: "2021 – 2024",
      title: "Bachelor of Arts",
      institution: "University of Calicut",
      description:
        "Undergraduate degree focused on communication, analytical thinking, presentation, and problem-solving.",
    },
  ] satisfies EducationItem[],

  resumeProjects: [
    {
      id: "rp-01",
      title: "Full Stack E-Commerce Application",
      technologies: "React.js, MongoDB",
      description:
        "Developed a database-driven e-commerce application with a responsive user interface, structured product management, and dynamic product displays focused on usability, scalability, and an efficient online shopping experience.",
    },
    {
      id: "rp-02",
      title: "Smart Attendance Management & Automation System",
      technologies: "Next.js, Node.js, WhatsApp Integration",
      description:
        "Developed a digital attendance management dashboard featuring employee registration, punch-in and punch-out tracking, administrative controls, attendance reporting, and WhatsApp integration to streamline communication and automation.",
    },
    {
      id: "rp-03",
      title: "Corporate & Business Website Development",
      technologies: "React.js, Next.js, WordPress",
      description:
        "Designed and developed professional, responsive, and SEO-friendly business websites for multiple agencies and organizations focused on brand identity, user experience, website performance, and lead generation.",
    },
    {
      id: "rp-04",
      title: "CRM Software for Digital Marketing Agencies",
      technologies: "CRM Applications, Dashboard Development, Workflow Automation",
      description:
        "Developed a customized Customer Relationship Management application designed to streamline digital marketing agency operations, centralize client information, manage leads, organize follow-ups, and improve internal workflow efficiency.",
    },
  ] satisfies ResumeProjectHighlight[],

  // --------------------------------------------------------------------------
  // 8. TECHNICAL SKILLS, PROFESSIONAL SKILLS & LANGUAGES (About Page)
  // --------------------------------------------------------------------------
  skillGroups: [
    {
      id: "frontend-backend",
      index: "01",
      title: "Frontend, Backend & Database",
      subtitle: "Modern full-stack web engineering",
      skills: [
        "React.js",
        "Next.js",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Bootstrap",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "REST APIs",
        "MongoDB",
      ],
    },
    {
      id: "cms-software",
      index: "02",
      title: "CMS, E-Commerce & Software",
      subtitle: "Custom business platforms & automation",
      skills: [
        "WordPress",
        "WooCommerce",
        "Elementor",
        "ACF",
        "CRM Applications",
        "Dashboard Development",
        "Business Process Automation",
        "WhatsApp Integration",
      ],
    },
    {
      id: "tools-hosting",
      index: "03",
      title: "Tools, Hosting & Deployment",
      subtitle: "Production shipping & infrastructure",
      skills: [
        "Git",
        "GitHub",
        "Visual Studio Code",
        "Hostinger",
        "Domain Management",
        "Website Migration",
        "SSL Configuration",
        "SEO Optimization",
      ],
    },
  ] satisfies SkillGroup[],

  professionalSkills: [
    "Leadership and Team Management",
    "Teaching and Mentorship",
    "Client Relationship Management",
    "Project Management",
    "Communication and Presentation",
    "Analytical Thinking and Problem-Solving",
    "Business Development",
    "Adaptability and Continuous Learning",
  ],

  languages: ["Malayalam", "English", "Arabic"],

  // --------------------------------------------------------------------------
  // 9. NAVIGATION & CONTACT FORM OPTIONS
  // --------------------------------------------------------------------------
  navigation: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],

  contactProjectTypes: [
    "Portfolio / Brand Site",
    "Web Application",
    "UI/UX & Design System",
    "Motion & Redesign",
    "Other Inquiry",
  ],

  // --------------------------------------------------------------------------
  // 10. HOMEPAGE SKILLS MATRIX (Matches Reference Visual)
  // --------------------------------------------------------------------------
  skillToolsHeader: {
    title: "Tools & Technologies I work with",
    subtitle:
      "A curated list of the languages, frameworks, and tools I use to build scalable and responsive digital solutions.",
  },

  skillTools: [
    {
      id: "react",
      name: "React.js",
      proficiency: 90,
      color: "#58C4DC",
      iconKey: "react",
    },
    {
      id: "nodejs",
      name: "Node.js",
      proficiency: 85,
      color: "#539E43",
      iconKey: "nodejs",
    },
    {
      id: "mongodb",
      name: "MongoDB",
      proficiency: 80,
      color: "#47A248",
      iconKey: "mongodb",
    },
    {
      id: "express",
      name: "Express",
      proficiency: 80,
      color: "#FFFFFF",
      iconKey: "express",
    },
    {
      id: "wordpress",
      name: "WordPress",
      proficiency: 95,
      color: "#21759B",
      iconKey: "wordpress",
    },
    {
      id: "javascript",
      name: "JavaScript",
      proficiency: 90,
      color: "#F7DF1E",
      iconKey: "javascript",
    },
    {
      id: "tailwind",
      name: "Tailwind",
      proficiency: 80,
      color: "#2DD4BF",
      iconKey: "tailwind",
    },
    {
      id: "html5",
      name: "HTML5",
      proficiency: 98,
      color: "#E34F26",
      iconKey: "html5",
    },
    {
      id: "css3",
      name: "CSS3",
      proficiency: 95,
      color: "#1572B6",
      iconKey: "css3",
    },
    {
      id: "bootstrap",
      name: "Bootstrap",
      proficiency: 85,
      color: "#7952B3",
      iconKey: "bootstrap",
    },
    {
      id: "photoshop",
      name: "Photoshop",
      proficiency: 80,
      color: "#31A8FF",
      iconKey: "photoshop",
    },
    {
      id: "illustrator",
      name: "Illustrator",
      proficiency: 70,
      color: "#FF9A00",
      iconKey: "illustrator",
    },
  ] satisfies SkillToolItem[],

  // --------------------------------------------------------------------------
  // 11. WHY CHOOSE US (Short-Form Pillars)
  // --------------------------------------------------------------------------
  whyChooseUs: [
    {
      id: "why-speed",
      title: "Performance First",
      description:
        "Clean, lightweight code engineered for fast loads and top Core Web Vitals.",
      iconName: "Zap",
    },
    {
      id: "why-motion",
      title: "Purposeful Motion",
      description:
        "Smooth 60fps scroll choreography and micro-interactions that elevate clarity.",
      iconName: "Sparkles",
    },
    {
      id: "why-responsive",
      title: "Responsive Precision",
      description:
        "Pixel-accurate layouts that adapt seamlessly from mobile to widescreen.",
      iconName: "Smartphone",
    },
    {
      id: "why-reliable",
      title: "Reliable Delivery",
      description:
        "Clear milestones, transparent updates, and production-ready handoff.",
      iconName: "ShieldCheck",
    },
  ] satisfies WhyChooseItem[],

  // --------------------------------------------------------------------------
  // 12. CLIENTS & PARTNERS
  // --------------------------------------------------------------------------
  clients: [
    "Advozo Digital",
    "NYN Digital",
    "Artline Constructions",
    "Toys Gram KSA",
    "SRC India",
    "APACS Capital",
    "Zafron Resto",
  ],

  // --------------------------------------------------------------------------
  // 13. BLOGS (Three Short-Form Articles)
  // --------------------------------------------------------------------------
  blogs: [
    {
      id: "blog-motion",
      slug: "designing-60fps-scroll-motion",
      category: "Motion",
      date: "Dec 2026",
      publishedAt: "2026-12-05",
      readTime: "4 min read",
      title: "Designing 60fps Scroll Motion Without Slowing Down the Page",
      excerpt:
        "How GPU-composited transforms and restrained choreography make websites feel alive while keeping Lighthouse scores near 100.",
      content: [
        "Great web motion should feel effortless—like turning the pages of a well-bound book rather than watching a heavy presentation.",
        "By sticking to GPU-accelerated properties like transform and opacity, pairing Lenis smooth scrolling with spring physics, and honoring prefers-reduced-motion, interfaces stay crisp across desktop and mobile devices.",
      ],
      tags: ["Framer Motion", "Core Web Vitals", "Scroll Choreography", "React.js"],
      keyTakeaways: [
        "Animate composited properties (transform, opacity, clip-path) instead of layout properties like top, left, or height on scroll.",
        "Always honor prefers-reduced-motion using a dedicated motion hook so accessibility and comfort stay intact.",
        "Keep initial above-the-fold typography and key hero media readable immediately without blocking SSR content.",
      ],
      sections: [
        {
          id: "motion-with-purpose",
          heading: "Why Motion Needs Restraint on Business Websites",
          paragraphs: [
            "Great web motion should feel effortless—like turning the pages of a well-bound book rather than watching a heavy presentation. On agency flagships, portfolios, and product pages, animation should clarify hierarchy and transitions instead of delaying what a visitor came to read.",
            "When building interactive React and Next.js interfaces for clients in Kerala and internationally, the primary goal is always clarity: smooth spatial transitions that guide focus toward key calls to action without hurting responsiveness.",
          ],
        },
        {
          id: "composited-properties",
          heading: "Stick to GPU-Composited Properties",
          paragraphs: [
            "Not all CSS properties cost the same to animate. Animating width, height, top, or margin forces the browser through layout recalculation and repainting on every frame, causing visible jank on mid-range mobile devices.",
            "By sticking to GPU-composited properties—translate3d, scale, rotate, and opacity—alongside calibrated spring physics and Lenis smooth scrolling, browsers handle motion on the compositor thread cleanly at 60fps.",
          ],
        },
        {
          id: "accessibility-and-seo",
          heading: "Preserving Reduced Motion & Search Crawlability",
          paragraphs: [
            "Every motion system should respect user OS preferences via prefers-reduced-motion so visitors sensitive to vestibular movement get clean, instant state transitions.",
            "Equally important for SEO and Core Web Vitals is keeping semantic headings, canonical links, and primary copy rendered cleanly in server HTML so search engines and assistive technologies never depend on scroll reveals to read your page.",
          ],
        },
      ],
      relatedServiceIds: ["service-03", "service-05"],
      relatedProjectSlugs: ["muhammed-shafi-2025", "advozo-digital"],
    },
    {
      id: "blog-typography",
      slug: "editorial-grids-for-modern-brands",
      category: "UI/UX",
      date: "Nov 2026",
      publishedAt: "2026-11-18",
      readTime: "3 min read",
      title: "Why Short-Form Editorial Layouts Convert Better on Landing Pages",
      excerpt:
        "Trimming visual clutter and pairing disciplined spacing with clear hierarchy helps visitors understand your value in seconds.",
      content: [
        "Visitors scan before they read. When every section leads with a crisp eyebrow, concise headline, and focused action, cognitive load drops immediately.",
        "Intentional whitespace and alternating light-and-dark surfaces naturally guide the eye down the page without overwhelming the reader.",
      ],
      tags: ["Editorial UI", "Landing Pages", "Typography", "Conversion UX"],
      keyTakeaways: [
        "Lead each section with a clear eyebrow, a scannable headline, and one focused supporting summary.",
        "Use light-and-dark surface contrast intentionally to separate proof, services, and inquiry blocks.",
        "Replace crowded multi-button hero banners with one primary action and one secondary exploratory route.",
      ],
      sections: [
        {
          id: "visitors-scan-first",
          heading: "Design for How Decision-Makers Actually Scan",
          paragraphs: [
            "Visitors scan before they read. Whether a founder in Malappuram is evaluating a WordPress agency site or a retail buyer is browsing a WooCommerce storefront, the first five seconds determine whether they stay.",
            "When every section leads with a crisp eyebrow, concise headline, and focused action, cognitive load drops immediately and users locate the right proof or service without hunting.",
          ],
        },
        {
          id: "surface-contrast-and-rhythm",
          heading: "Intentional Whitespace and Light-Dark Contrast",
          paragraphs: [
            "Tight vertical rhythm paired with generous horizontal breathing room keeps long-scroll landing pages approachable. Alternating crisp editorial light sections with high-contrast dark surfaces—such as technical stack showcases or client testimonials—acts as natural chapter markers.",
            "In projects like NYN Digital, Advozo Digital, and APACS Capital, structuring services into clean bento cards and metric blocks helped turn complex offerings into clear visual summaries.",
          ],
        },
        {
          id: "clear-conversion-paths",
          heading: "Direct Next Steps Without Friction",
          paragraphs: [
            "Strong editorial grids never leave the visitor wondering what to do next. Each proof section connects naturally to live case studies, full service specifications, or direct WhatsApp and inquiry actions.",
          ],
        },
      ],
      relatedServiceIds: ["service-03", "service-04"],
      relatedProjectSlugs: ["nyn-digital", "apacs-capital", "zafron-resto"],
    },
    {
      id: "blog-frontend",
      slug: "nextjs-tailwind-component-craft",
      category: "Engineering",
      date: "Oct 2026",
      publishedAt: "2026-10-12",
      readTime: "5 min read",
      title: "Structuring Reusable Front-End Systems with React & Tailwind",
      excerpt:
        "Practical patterns for keeping design tokens, typography scales, and interactive cards maintainable as a site grows.",
      content: [
        "Centralizing content models and styling tokens prevents visual drift across pages and speeds up future iterations.",
        "Small, single-purpose UI primitives—like spotlight cards, magnetic buttons, and masked text reveals—compose cleanly into expressive landing experiences.",
      ],
      tags: ["Next.js", "React.js", "Tailwind CSS", "Design Systems"],
      keyTakeaways: [
        "Centralize project data, service catalogs, and SEO metadata models to eliminate cross-page drift.",
        "Compose small, typed UI primitives rather than duplicating card markup across routes.",
        "Choose Next.js App Router SSG when SEO crawlability, metadata, and structured data matter.",
      ],
      sections: [
        {
          id: "centralized-content-models",
          heading: "Centralize Data Models Early",
          paragraphs: [
            "Centralizing content models and styling tokens prevents visual drift across pages and speeds up future iterations. When your projects, services, skills, FAQ entries, and navigation share a single typed TypeScript structure, updating one detail updates pages, sitemaps, and structured data together.",
            "This exact pattern powers full-stack React and Next.js applications as well as modular marketing sites where new case studies or articles can ship in minutes.",
          ],
        },
        {
          id: "composable-ui-primitives",
          heading: "Small, Single-Purpose UI Primitives",
          paragraphs: [
            "Small, single-purpose UI primitives—like spotlight cards, magnetic action buttons, semantic section headers, and masked text reveals—compose cleanly into expressive landing pages without sacrificing accessibility.",
            "Keeping heading semantics configurable at the component level (such as supporting h1, h2, and h3 tags cleanly) ensures visual components never break document outline rules.",
          ],
        },
        {
          id: "fullstack-readiness",
          heading: "Scaling Into Full-Stack & CRM Workflows",
          paragraphs: [
            "The same component discipline carries directly into custom MERN stack applications, Node.js/Express REST APIs, and business automation dashboards—allowing teams to start with a lean marketing presence and expand cleanly over time.",
          ],
        },
      ],
      relatedServiceIds: ["service-01", "service-06"],
      relatedProjectSlugs: ["sijin-koovallor", "muhammed-shafi-2025", "toysgram-ksa"],
    },
  ] satisfies BlogPostItem[],

  // --------------------------------------------------------------------------
  // 14. FAQ (Short-Form Accordion)
  // --------------------------------------------------------------------------
  faqs: [
    {
      id: "faq-1",
      question: "What types of projects do you take on?",
      answer:
        "I build custom portfolios, SaaS marketing sites, brand flagships, WordPress websites, and interactive React/Next.js front-end applications.",
    },
    {
      id: "faq-2",
      question: "How long does a typical website take?",
      answer:
        "A focused landing page or portfolio takes 1–2 weeks, while full multi-page web applications or custom design systems usually take 3–6 weeks.",
    },
    {
      id: "faq-3",
      question: "Do you handle both design and development?",
      answer:
        "Yes. I take projects from initial visual direction and UI/UX layout all the way through responsive front-end engineering, motion, and deployment.",
    },
    {
      id: "faq-4",
      question: "Will my website be mobile-friendly and SEO-ready?",
      answer:
        "Every build is responsive across phones, tablets, and desktops, with semantic HTML, fast asset loading, and clean technical SEO foundations.",
    },
    {
      id: "faq-5",
      question: "How do we get started?",
      answer:
        "Simply send a short note via the Get in Touch section below with your goals and timeline, and I will reply within 24 hours.",
    },
  ] satisfies FaqItem[],

  // --------------------------------------------------------------------------
  // 15. TESTIMONIALS (Short-Form Client Feedback)
  // --------------------------------------------------------------------------
  testimonials: [
    {
      id: "test-1",
      quote:
        "Muhammed transformed our rough concept into a fast, refined flagship site. The scroll motion feels effortless and our inquiries doubled in the first month.",
      name: "Amina Rahman",
      role: "Founder",
      company: "Verdant Studio",
    },
    {
      id: "test-2",
      quote:
        "Rare combination of sharp visual taste and clean React code. Every component was delivered on time with meticulous attention to detail.",
      name: "Daniel Mercer",
      role: "Head of Product",
      company: "Monolith Labs",
    },
    {
      id: "test-3",
      quote:
        "Our new site loads almost instantly and looks unmistakable on every screen size. Working together was clear and stress-free from day one.",
      name: "Sana Khalid",
      role: "Creative Director",
      company: "Kinetik Press",
    },
  ] satisfies TestimonialItem[],
};
