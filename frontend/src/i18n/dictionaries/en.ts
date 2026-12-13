/**
 * English — source of truth. `Dictionary` is inferred from this object, so
 * th.ts / ru.ts must have exactly the same shape (TypeScript enforces it).
 */
export const en = {
  meta: {
    title: "Lextago — Software studio from Bangkok",
    description:
      "Lextago designs and builds web apps, business systems and mobile products — story-driven, pixel-precise and built to convert.",
  },
  nav: {
    scrollToTop: "Back to top",
    links: ["Services", "Work", "Process", "Insights", "About"],
    getStarted: "Get started",
    openMenu: "Open menu",
    language: "Language",
    theme: "Theme",
    themeSystem: "System",
    themeLight: "Light",
    themeDark: "Dark",
    home: "Lextago home",
  },
  blog: {
    nav: "Insights",
    eyebrow: "Insights",
    title: "Notes from the",
    accent: "studio.",
    subtitle: "Case studies, guides and lessons from building web apps, business systems and mobile products in Bangkok.",
    search: "Search articles…",
    all: "All",
    featured: "Featured",
    latest: "Latest articles",
    showing: "Showing {shown} of {total}",
    empty: "No articles match your search yet.",
    soon: "No articles yet — check back soon.",
    loadMore: "Load more articles",
    readArticle: "Read article",
    read: "Read",
    minRead: "{n} min read",
    back: "Insights",
    keepReading: "Keep reading",
    ctaEyebrow: "Need a system like this?",
    ctaTitle: "Hire us on Fastwork",
    ctaSub: "5.0 ★ · 7 orders · 4 clients rehired",
    ctaButton: "Let's chat",
    copy: "Copy",
    copied: "Copied",
    plain: "Plain text",
    by: "By",
    metaTitle: "Insights — Lextago",
    metaDesc: "Case studies, guides and lessons from a Bangkok software studio.",
    categories: {
      "case-study": "Case studies",
      guide: "Guides",
      fastwork: "Fastwork",
      "ux-ui": "UX/UI",
      engineering: "Engineering",
    },
    categoryOne: {
      "case-study": "Case study",
      guide: "Guide",
      fastwork: "Fastwork",
      "ux-ui": "UX/UI",
      engineering: "Engineering",
    },
  },
  hero: {
    pill: "Available on Fastwork now · ★ 5.0 · 4 clients rehired",
    line1: "We craft software",
    before: "that",
    accent: "moves",
    after: "business",
    subtitle:
      "Lextago is a software studio from Bangkok. We design and build web apps, business systems and mobile products — story-driven, pixel-precise and built to convert.",
    tags: ["Web app", "Business system", "Mobile app", "UX/UI design"],
    ctaPrimary: "Get started",
    ctaFastwork: "Hire on Fastwork",
    mascotAlt: "Gogo, the Lextago mascot: a friendly indigo squircle with a lime slash ear, waving hello",
  },
  clients: { label: "Trusted by teams at", aria: "Clients" },
  services: {
    eyebrow: "What we do",
    title: "Products built to",
    accent: "ship.",
    subtitle: "One studio for design, engineering and launch.",
    action: "All services",
    items: [
      {
        title: "Development",
        description: "Web and mobile apps that fit your business.",
        points: ["Web Application", "Mobile Application", "Business System", "IoT Application"],
      },
      {
        title: "Security",
        description: "Security solutions for your systems.",
        points: ["OTP (One Time Password)", "2FA (Two-Factor Authentication)", "WAF (Web Application Firewall)"],
      },
      {
        title: "Launch a website fast",
        description: "Ship your product in weeks, not months.",
        points: [],
      },
      {
        title: "Accessibility audit",
        description: "Accessible, fast and SEO-ready by default.",
        points: [],
      },
      {
        title: "One-click deployment",
        description: "Prepare, build, deploy and go live in one pipeline.",
        points: [],
      },
      {
        title: "Consultant",
        description: "Expert advice on system design and development.",
        points: ["System Design", "System Development", "Cybersecurity Service", "Training Users"],
      },
      {
        title: "Design",
        description: "UX/UI design focused on user experience.",
        points: ["UX/UI Design", "UX Writing & Research", "Branding Design", "Design Thinking"],
      },
      {
        title: "Cloud",
        description: "Efficient and secure cloud services.",
        points: ["Domain & Hosting", "Database", "Server"],
      },
      {
        title: "Social Management",
        description: "Manage social media to grow your reach.",
        points: ["Social Chat", "Chat Bot", "Post", "CRM", "etc."],
      },
      {
        title: "Digital Marketing",
        description: "Digital marketing strategy to boost sales.",
        points: ["SEO", "Google Ads", "Broadcast", "Boost Post", "etc."],
      },
      {
        title: "Application",
        description: "Apps on Android and iOS.",
        points: ["Android", "iOS"],
      },
      {
        title: "Data Analytics",
        description: "Analyse data to drive your business.",
        points: ["Big data", "AI", "Machine Learning"],
      },
    ],
  },
  tech: {
    eyebrow: "Our stack",
    title: "Technology we",
    accent: "trust.",
    subtitle: "Proven tools, picked per project — not per trend.",
    label: "Stack",
    groups: [
      { title: "Frontend", description: "Fast, accessible interfaces for web." },
      { title: "Backend", description: "APIs and services that scale with you." },
      { title: "Mobile", description: "One codebase, iOS and Android." },
      { title: "Data & messaging", description: "Reliable storage and real-time pipelines, including IoT." },
      { title: "Cloud & DevOps", description: "Containerised, deployed and monitored on AWS." },
    ],
  },
  connect: {
    eyebrow: "Integrations",
    title: "Connect to your",
    accent: "existing systems.",
    subtitle: "Plug into the tools you already run — ERP, payments, databases and third-party APIs — and ship one workflow on top.",
    sourcesLabel: "Your systems",
    outputsLabel: "What we ship",
    hub: { title: "Lextago", caption: "Custom workflow", steps: ["Sync", "Automate", "Deliver"] },
    sources: [
      { title: "ERP & accounting", caption: "REST · CSV · SFTP" },
      { title: "Payments & billing", caption: "Webhooks · Gateways" },
      { title: "Database & CRM", caption: "SQL · NoSQL · MQTT" },
      { title: "Third-party APIs", caption: "LINE · Maps · Email" },
    ],
    outputs: [
      { title: "Web application", caption: "Customer & staff portals" },
      { title: "Live dashboard", caption: "Real-time reports & IoT" },
      { title: "Mobile app", caption: "iOS & Android" },
    ],
    features: [
      { title: "Use your APIs", description: "We read and write to the systems you already trust — no rip-and-replace." },
      { title: "Pre-built connectors", description: "Reusable adapters for payments, auth, messaging and storage speed up delivery." },
      { title: "Custom workflows", description: "Rules, approvals and automations shaped around how your team actually works." },
    ],
  },
  fastwork: {
    badge: "Available now on Fastwork",
    title: "Hire us safely on",
    accent: "Fastwork.",
    subtitle: "Escrow-protected payments, clear packages and real reviews — book a package or request a custom quote.",
    cta: "View Fastwork profile",
    stats: [
      { value: "5.0 ★", label: "Average rating" },
      { value: "7", label: "Orders completed" },
      { value: "4", label: "Clients rehired" },
      { value: "5+ yrs", label: "Full-stack experience" },
    ],
    packages: [
      {
        category: "Full stack",
        title: "Web Application",
        description: "Fast-loading, modern web app — frontend, backend, database & deploy.",
      },
      {
        category: "Design",
        title: "UX/UI Design",
        description: "Research-led flows and high-fidelity Figma screens with a design system.",
      },
      {
        category: "IoT",
        title: "IoT + Live Dashboard",
        description: "ESP32/ESP8266 devices streaming to a real-time web dashboard over MQTT.",
      },
    ],
    mostBooked: "Most booked",
    from: "from",
    /** Shown under converted prices — Fastwork always charges in Thai Baht. */
    billedIn: "Billed as {price} on Fastwork",
    book: "Book on Fastwork",
  },
  work: {
    eyebrow: "Selected work",
    title: "Let the work",
    accent: "speak.",
    action: "View all projects",
    viewCase: "View case ↗",
    items: [
      { title: "Lae Lay Grill — Restaurant Website & CMS", meta: "Web app · Reservations, menu, chatbot", tag: "Web app" },
      { title: "Community Hub — Local Marketplace", meta: "Platform · Buyer, seller & admin", tag: "Platform" },
      { title: "THE AJ EXPLORER — Travel Booking", meta: "Web app · Packages, booking & back office", tag: "Booking" },
      { title: "WHITE.EED — Back Office & Stock", meta: "Business system · Products, orders, reports", tag: "Business system" },
    ],
  },
  marquee: ["Web App", "Business System", "Mobile App", "UX/UI Design"],
  process: {
    eyebrow: "Our process",
    title: "A simple process,",
    accent: "made for you.",
    steps: [
      {
        title: "Tell us your idea",
        description: "Share your goals in a 2-minute brief. We reply within 24 hours with questions & next steps.",
        details: [
          { label: "Brand", value: "Your Company" },
          { label: "Contact", value: "hello@you.co" },
          { label: "Status", value: "New" },
        ],
      },
      {
        title: "Scope & design",
        description: "We map flows, agree scope and timeline, then design every screen in Figma with you.",
        details: [
          { label: "Scope", value: "Web app + Admin" },
          { label: "Timeline", value: "6 weeks" },
          { label: "Status", value: "Ready" },
        ],
      },
      {
        title: "Build & launch",
        description: "We develop, test and ship — then train your team and stay on for post-launch care.",
        details: [
          { label: "Deploy", value: "Vercel · AWS" },
          { label: "Support", value: "3 months" },
          { label: "Status", value: "Shipped" },
        ],
      },
    ],
  },
  quote: {
    eyebrow: "Free quote · No commitment",
    title: "Have a project in mind? Let’s build it together.",
    checklist: [
      "Free quote & timeline estimate in 48h",
      "Custom UX/UI — no templates",
      "Responsive, fast & SEO-ready",
      "CMS / admin training for your team",
      "3 months post-launch care",
    ],
    form: {
      title: "Quick brief",
      name: "Your name",
      namePlaceholder: "Somchai P.",
      email: "Email",
      emailPlaceholder: "you@company.com",
      scope: "Project scope",
      scopePlaceholder: "e.g. Customer portal + admin dashboard",
      budget: "Budget (THB, optional)",
      budgetPlaceholder: "45000",
      budgetHint: "Whole baht — a rough range is fine.",
      notes: "Anything else? (optional)",
      notesPlaceholder: "Deadlines, links, references…",
      submit: "Send brief",
      sending: "Sending…",
      sent: "Brief sent!",
      success: "Thanks — we’ll reply within 24 hours.",
      error: "Something went wrong. Please try again.",
    },
  },
  testimonial: {
    aria: "Testimonial",
    quote:
      "Lextago understood our brand from day one. They turned a messy spreadsheet process into a system our whole team loves.",
    role: "COO, Fleetly Logistics",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    subtitle: "Still curious? Book a 20-minute call — no pitch, just answers.",
    items: [
      {
        question: "How long does a project take?",
        answer:
          "Most websites launch in 2–4 weeks; web apps and business systems usually take 6–12 weeks depending on scope.",
      },
      {
        question: "How much does a project start at?",
        answer:
          "Fastwork packages start from {price:1500} for IoT dashboards and {price:4000} for web applications. Custom projects are quoted after a free 48-hour estimate.",
      },
      {
        question: "Do you maintain the product after launch?",
        answer:
          "Yes — every project includes 3 months of post-launch care, and we offer ongoing maintenance plans after that.",
      },
      {
        question: "What do I need to prepare before we start?",
        answer:
          "Just your goals, any brand assets you have and examples you like. We’ll guide you through the rest in the brief.",
      },
      {
        question: "Can my team edit content ourselves?",
        answer: "Yes. We build an admin / CMS for content that changes often and train your team to use it.",
      },
    ],
  },
  finalCta: { title: "Let’s build", accent: "together", cta: "Start your project" },
  footer: {
    tagline: "Software studio crafting web apps, business systems & mobile products.",
    menu: "Menu",
    contact: "Contact",
    social: "Social",
    location: "Bangkok, Thailand",
    rights: "Lextago Software Studio. All rights reserved.",
  },
  popup: {
    aria: "Hire us on Fastwork",
    available: "Available now on",
    subtitle: "For guaranteed delivery and secured payments",
    chat: "Let’s chat",
    close: "Close",
    photoAlt: "Han, Lextago founder",
  },
};

export type Dictionary = typeof en;
