/* English copy for every localized page. uk.ts mirrors this shape (type Dict).
   Only visible text lives here: links and images stay in the components,
   matched to these entries by position. */

export const en = {
  /* ---------- Chrome shared by every page (header, footer, menus) ---------- */
  chrome: {
    skip: "Skip to content",
    homeLabel: "Kodo, home",
    topLabel: "Kodo, back to top",
    nav: {
      label: "Main navigation",
      mobileLabel: "Mobile navigation",
      services: "Services",
      work: "Work",
      about: "About",
      blog: "Blog",
      contact: "Contact",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    /* AI, Mobile, React, Webflow, HubSpot — in SERVICE_PAGES order */
    services: [
      { title: "AI development", sub: "Agents, automations, AI features" },
      { title: "Mobile apps", sub: "iOS and Android with React Native" },
      { title: "React & Next.js", sub: "SaaS, dashboards, MVPs" },
      { title: "Webflow", sub: "Marketing sites" },
      { title: "HubSpot", sub: "Themes and modules" },
    ],
    lang: {
      label: "Language",
      en: "English",
      uk: "Українська",
    },
    cta: { telegram: "Message me on Telegram", email: "Email", linkedin: "LinkedIn" },
    footer: {
      brand: "Kodo · AI engineering by Yurii Kachan",
      place: "Built in Ukraine, working worldwide",
      privacy: "Privacy",
    },
    breadcrumbs: { label: "Breadcrumb", home: "Home" },
    faq: { eyebrow: "FAQ" },
  },

  /* ---------- Homepage ---------- */
  home: {
    meta: {
      title: "AI Engineer: AI Agents, Automations & AI Apps | Kodo",
      description:
        "I build AI into products and business processes: AI agents, automations and AI-powered web and mobile apps. First reply within 24 hours.",
    },
    hero: {
      eyebrow: "AI Engineer · Ukraine, working worldwide",
      title1: "AI that works in your product -",
      title2: "not just in a demo.",
      lead: "I'm Yurii Kachan, an AI engineer. I build AI agents, automations and AI-powered web and mobile apps - from idea to launch.",
      work: "See my work",
      note: "First reply within 24 hours · No calls required",
    },
    clients: { title: "Worked with" },
    services: {
      title: "What I build",
      /* links by position: AI, AI, React, Mobile, Webflow, Telegram */
      items: [
        { title: "AI agents and automations", desc: "Agents that take routine work off your team: processing requests, answering customers, moving data between your tools." },
        { title: "AI in your product", desc: "Chatbots, assistants and smart features on ChatGPT, Claude and other models, set up for your data and your task." },
        { title: "AI-powered web apps and SaaS", desc: "Interface, backend, database and payments, with AI where it brings real value. React, Next.js, Node.js." },
        { title: "Mobile apps", desc: "iOS and Android apps built with React Native, from design to the stores." },
        { title: "Websites and landing pages", desc: "Fast, SEO-friendly sites on Webflow, HubSpot or Next.js." },
        { title: "Not sure where AI fits?", desc: "Tell me about your business. I'll tell you honestly what's worth automating and what isn't." },
      ],
    },
    work: {
      title: "Selected work",
      readStory: "Read the story",
      /* Nject, SimplyNode, Natural Links, SOAX, Ninjable and TIA */
      cases: [
        { title: "Nject", text: "A Chrome extension that adds AI tools to 7 AI chats, from ChatGPT and Claude to Gemini and Perplexity: prompt improvement, autocomplete, memory. Built from scratch. Live in the Chrome Web Store with paying users." },
        { title: "SimplyNode", text: "Redesign and move of a ~700-page site from Webflow to Next.js and Storyblok. Mobile PageSpeed went from 37 to 91-95, with zero lost URLs." },
        { title: "Natural Links", text: "Redesign of a SaaS link-building platform (Next.js, PostgreSQL, 3 payment providers), plus its marketing site." },
        { title: "SOAX", text: "The main site of a proxy provider, moved from HubSpot to Next.js and Storyblok, with interactive tools like an IP checker and a cURL converter." },
        { title: "Ninjable and TIA", text: "Marketing sites on HubSpot with custom themes and modules." },
      ],
    },
    about: {
      title: "Who you'll work with",
      text: [
        "I'm Yurii, an AI engineer from Ukraine with 6+ years in product development. I started building before the AI era, so I know how things work under the hood - architecture, performance, payments, what breaks in production.",
        "Today AI agents handle most of my routine work. You get the speed of AI and the reliability of experience. You work with me directly, from the first message to launch.",
      ],
      more: "More about me",
      photoAlt: "Yurii Kachan, AI engineer",
    },
    testimonial: {
      quote:
        "“One of the most skilled and reliable developers I’ve worked with. He never once said something wasn’t possible without fully exploring all options.”",
      author: "Jake Cornish",
      role: "CIM Qualified Marketing Specialist, B2B Tech SaaS",
      verify: "Verify on LinkedIn",
    },
    process: {
      title: "How we work together",
      steps: [
        { title: "You write", text: "Tell me about your task in Telegram or by email. No calls needed." },
        { title: "I plan", text: "Within 24 hours you get a plan: what I'll build, in what order, and an estimate in hours." },
        { title: "I build", text: "Short iterations with a working version every few days and updates in chat." },
        { title: "Launch", text: "I deploy, check speed and stability, and hand over everything: code, access, docs." },
        { title: "After launch", text: "I stay available for fixes and new features, paid hourly." },
      ],
    },
    faq: {
      title: "Questions and answers",
      items: [
        { q: "What does an AI engineer actually do for my business?", a: "I make AI do useful work in your product or processes: an assistant that answers customers from your data, an agent that handles requests, an AI feature inside your app. Working software, not research." },
        { q: "Do you train your own models?", a: "No. I take proven models like GPT and Claude and set them up for your task: prompts, your data, the right model for the price. For most businesses this is faster and cheaper than training." },
        { q: "Can you add AI to a product we already have?", a: "Yes. I work with existing React, Next.js and Node.js codebases, and with Webflow and HubSpot sites." },
        { q: "I built an app with Lovable, Bolt or Cursor and got stuck. Can you help?", a: "Yes, it's a common case. I review what you have, fix what breaks and bring it to a state real users can rely on." },
        { q: "How do you charge?", a: "Hourly. Before we start, you get an estimate in hours for each part, so there are no surprises." },
        { q: "Do we need calls?", a: "No. I work in writing - Telegram, Slack or email. It's faster, and every decision stays on record." },
        { q: "Is Kodo a team?", a: "No, Kodo is me. You talk to the person who builds your product." },
      ],
    },
    contact: {
      title: "Have a task for AI?",
      text: "Write a few lines about it. Within 24 hours you'll get a plan and an estimate.",
    },
  },

  /* ---------- Service pages (same shape for all five) ---------- */
  ai: {
    meta: {
      title: "AI Development: Agents, Automations & LLM Integrations | Kodo",
      absoluteTitle: true,
      description: "AI assistants, agents and automations on ChatGPT, Claude and other models - set up for your data and built into your product.",
    },
    crumb: "AI development",
    eyebrow: "AI development",
    title: "AI agents and automations that do real work.",
    accent: "",
    lead: "I build AI into your product and your processes - on ChatGPT, Claude and other models, set up for your data.",
    button: "Tell me about your task",
    featuresTitle: "What I do",
    features: [
      { title: "AI assistants and chatbots", text: "They answer customers and staff from your docs, site and database, in your tone." },
      { title: "AI agents", text: "They handle multi-step tasks: read a request, check the data, act in your tools and report back." },
      { title: "Automations", text: "Your CRM, email, Telegram, spreadsheets and AI connected, so routine work runs on its own." },
      { title: "AI features in apps", text: "Generation, smart search, summaries and voice input inside your web or mobile app." },
      { title: "MCP and tool integrations", text: "AI models get safe, limited access to your systems." },
    ],
    audienceTitle: "Who it's for",
    audience: [
      "Founders who want AI inside their product, not just on the pitch deck",
      "Businesses where the team loses hours on routine requests and data entry",
      "Teams with an AI prototype that works in a demo but not in production",
    ],
    processTitle: "How it works",
    steps: [
      { title: "Audit", text: "We look at your process and find what's worth automating and what isn't." },
      { title: "Prototype", text: "A working version on your real data, so you see the result before the full build." },
      { title: "Build", text: "I connect it to your product and tools and add checks so it doesn't break quietly." },
      { title: "Measure and tune", text: "Accuracy, speed and cost per request, adjusted on real usage." },
    ],
    proofTitle: "Proof",
    proof: [
      { title: "Nject", text: "AI tools inside 7 AI chats, live in the Chrome Web Store with paying users." },
      { title: "AI chat with voice input", text: "Added to a client's website, so visitors can ask questions by voice." },
    ],
    faq: [
      { q: "Which models do you use?", a: "OpenAI, Anthropic Claude, Google Gemini and others. I pick the model by quality and price for your task." },
      { q: "Is my data safe?", a: "Data stays in your accounts. I use business APIs that don't train on your data by default, and give AI access only to what it needs." },
      { q: "How much does AI cost to run?", a: "Before the build, you get an estimate of cost per request and per month at your volume." },
      { q: "Do you train custom models?", a: "No. I set up proven models for your task. For most businesses it's faster and cheaper." },
    ],
    ctaTitle: "What would you hand over to AI?",
    ctaLead: "Describe the task in a few lines. I'll reply within 24 hours with what's realistic and an estimate.",
  },
  mobile: {
    meta: {
      title: "React Native App Development with AI | Kodo",
      absoluteTitle: true,
      description: "iOS and Android apps with React Native, from design to App Store and Google Play. AI features, backend and payments included.",
    },
    crumb: "Mobile app development",
    eyebrow: "Mobile app development",
    title: "Mobile apps for iOS and Android -",
    accent: "with AI inside.",
    lead: "One codebase, two platforms, built with React Native. From design to the App Store and Google Play.",
    button: "Tell me about your app",
    featuresTitle: "What you get",
    features: [
      { title: "Design", text: "Screens and flows in Figma, made for thumbs, not for a desktop." },
      { title: "One app for iOS and Android", text: "React Native, so you pay for one build, not two." },
      { title: "Backend and payments", text: "Accounts, database, subscriptions and in-app payments." },
      { title: "AI features", text: "Chat assistants, voice input, smart search and content generation." },
      { title: "Store release", text: "App Store and Google Play setup, review and launch." },
    ],
    audienceTitle: "Who it's for",
    audience: [
      "Founders with an app idea who need an MVP to test with real users",
      "Web products that need a mobile app next to the site",
      "Apps started in AI builders that now need to become real, stable apps",
    ],
    processTitle: "How it works",
    steps: [
      { title: "Scope", text: "We agree on the first version: the few screens that prove the idea." },
      { title: "Design", text: "Key screens in Figma before any code." },
      { title: "Build", text: "A test build on your phone every few days." },
      { title: "Release", text: "Store review, launch and fixes after real users arrive." },
    ],
    proofTitle: "",
    proof: [] as { title: string; text: string }[],
    faq: [
      { q: "Why React Native and not native apps?", a: "One codebase for both platforms means a faster launch and lower cost. For most products the difference for users is invisible." },
      { q: "Can you build the backend too?", a: "Yes - accounts, database, payments and admin panel." },
      { q: "Do you publish the app to the stores?", a: "Yes, I handle the setup and review process with your developer accounts." },
    ],
    ctaTitle: "Have an app idea?",
    ctaLead: "Describe it in a few lines. I'll reply within 24 hours with a plan for the first version.",
  },
  react: {
    meta: {
      title: "React & Next.js Development for SaaS and Startups",
      absoluteTitle: false,
      description: "React and Next.js apps for SaaS and startups: dashboards, auth, Stripe, Supabase and AI features. Design or build from your Figma.",
    },
    crumb: "React Development",
    eyebrow: "React development",
    title: "Custom React and Next.js apps.",
    accent: "Built to scale, ready for AI.",
    lead: "SaaS products, dashboards and MVPs in React and Next.js - designed, built and launched by one engineer, with AI features where they bring value.",
    button: "Tell me about your app",
    featuresTitle: "Production-ready from day one",
    features: [
      { title: "SaaS interfaces", text: "Dashboards, admin panels and customer UIs, designed by me or built to your design system." },
      { title: "Full-stack integrations", text: "Auth, Stripe, Supabase, PostgreSQL and third-party APIs wired to the backend." },
      { title: "AI features", text: "Assistants, smart search, summaries and generation built into your app." },
      { title: "Clean, scalable code", text: "TypeScript, modular architecture and tested components." },
    ],
    audienceTitle: "Built for teams that need real software",
    audience: [
      "SaaS founders building an MVP or the next version",
      "Startups that need more than a website",
      "Teams moving off legacy tech to Next.js",
      "Teams with an AI-built prototype that has to become a real product",
    ],
    processTitle: "How we work",
    steps: [
      { title: "Brief in chat", text: "You describe the product, I ask the questions that matter." },
      { title: "Architecture and estimate", text: "A plan of the build and hours for each part." },
      { title: "Iterations", text: "A working version every few days." },
      { title: "Testing", text: "Checks on real devices and real data." },
      { title: "Launch and handoff", text: "Deploy, docs and access, all yours." },
    ],
    proofTitle: "Results",
    proof: [
      { title: "SimplyNode", text: "~700 pages moved from Webflow to Next.js. Mobile PageSpeed went from 37 to 91-95." },
      { title: "Nject", text: "React dashboard and Chrome extension with AI tools for 7 AI chats, live with paying users." },
    ],
    faq: [
      { q: "Do you design the product UI or only build it?", a: "Both. I can design it in Figma or build from your design." },
      { q: "What tech stack do you use?", a: "React, Next.js, TypeScript, Node.js, PostgreSQL, Prisma or Supabase, Stripe, and OpenAI or Claude for AI features." },
      { q: "Can you migrate our existing app?", a: "Yes. I've moved large sites and apps to Next.js without losing pages or search traffic." },
      { q: "Can you add AI to our React app?", a: "Yes - from a simple assistant to agents that work with your data." },
      { q: "Do you offer support after launch?", a: "Yes, fixes and new features, paid hourly." },
    ],
    ctaTitle: "Ready to build your React app?",
    ctaLead: "First reply within 24 hours, with a plan and an estimate. No calls required.",
  },
  webflow: {
    meta: {
      title: "Webflow Design & Development for Startups",
      absoluteTitle: false,
      description: "Webflow design and development: turnkey or pixel-perfect from your Figma. CMS, interactions, AI chat. Landing page in ~7 days.",
    },
    crumb: "Webflow Development",
    eyebrow: "Webflow development",
    title: "Pixel-perfect Webflow sites.",
    accent: "Launched in weeks.",
    lead: "Webflow design and development - turnkey from brief to launch, or pixel-perfect build from your Figma. Landing page in about 7 days, multi-page site in about 2 weeks.",
    button: "Tell me about your site",
    featuresTitle: "Everything you need to launch",
    features: [
      { title: "Design or build from Figma", text: "I design the site, or build exactly what's in your file." },
      { title: "CMS and interactions", text: "Blog, case studies and collections set up so your team edits without me. Smooth, fast animations." },
      { title: "SEO-ready", text: "Clean structure, fast loading, meta tags and redirects done right." },
      { title: "AI on your site", text: "Optional: an AI chat that answers visitors from your content, or forms connected to your CRM." },
    ],
    audienceTitle: "Built for teams that move fast",
    audience: [
      "Startups and SaaS companies that need a marketing site",
      "Teams with a finished design that need a clean build",
      "Founders who want a clear estimate before the start",
    ],
    processTitle: "From approved design to live Webflow",
    steps: [
      { title: "Brief or handoff", text: "You send the task or the Figma file." },
      { title: "Estimate", text: "Hours and timeline within 24 hours." },
      { title: "Build", text: "Daily updates in chat." },
      { title: "Revisions", text: "We polish until it matches." },
      { title: "Launch", text: "Domain, SEO settings and a short guide for your team." },
    ],
    proofTitle: "",
    proof: [] as { title: string; text: string }[],
    faq: [
      { q: "Do I need a finished design to start?", a: "No. I can design the site, or build from your Figma." },
      { q: "Can you work with my existing Webflow site?", a: "Yes - redesigns, new pages, fixes and speed improvements." },
      { q: "Do you set up the CMS?", a: "Yes, so your team can publish without a developer." },
      { q: "Can you add AI to my Webflow site?", a: "Yes, for example an AI chat that answers visitors from your content." },
    ],
    ctaTitle: "Ready to launch your Webflow site?",
    ctaLead: "First reply within 24 hours, with an estimate. No calls required.",
  },
  hubspot: {
    meta: {
      title: "HubSpot Theme, Module & CMS Development",
      absoluteTitle: false,
      description: "Custom HubSpot themes and modules, built to your design. Migrations to HubSpot CMS and AI features for your site.",
    },
    crumb: "HubSpot Development",
    eyebrow: "HubSpot development",
    title: "Custom HubSpot themes and modules.",
    accent: "Built to your exact design.",
    lead: "HubSpot CMS development - design plus build, or development from your approved designs. Themes your marketing team can edit without a developer.",
    button: "Tell me about your project",
    featuresTitle: "Everything you need to launch",
    features: [
      { title: "Custom themes", text: "Built to your design, fast and easy to edit." },
      { title: "Custom modules", text: "Landing page sections, pricing tables, interactive demos, forms and navigation." },
      { title: "Migration to HubSpot CMS", text: "From WordPress or another CMS, with pages and SEO kept." },
      { title: "AI on HubSpot", text: "Optional: an AI chat that answers visitors from your content, or smart forms that qualify leads." },
    ],
    audienceTitle: "Built for teams that move fast",
    audience: [
      "Marketing teams that need pages without waiting on developers",
      "Companies moving to HubSpot CMS",
      "Agencies that need a HubSpot developer for client work",
    ],
    processTitle: "From approved design to live HubSpot",
    steps: [
      { title: "Brief", text: "You send the task or the design." },
      { title: "Estimate", text: "Hours and timeline within 24 hours." },
      { title: "Build", text: "Theme and modules, with updates in chat." },
      { title: "Sandbox testing", text: "Everything checked before it goes live." },
      { title: "Handoff", text: "Docs so your team can edit on its own." },
    ],
    proofTitle: "Case: SOAX",
    proof: [
      { title: "SOAX", text: "I built the SOAX site on HubSpot, and later moved it to Next.js when the product outgrew the platform. So I know where HubSpot fits and where it doesn't." },
    ],
    faq: [
      { q: "Do you only build from Figma?", a: "No. I can design the pages too." },
      { q: "Can you match complex layouts in HubSpot?", a: "Yes, with custom modules instead of workarounds." },
      { q: "Can you build custom functionality in HubSpot?", a: "Yes - calculators, filters, interactive demos and integrations." },
      { q: "Do you work with existing HubSpot sites?", a: "Yes - new modules, fixes, redesigns and speed improvements." },
      { q: "How long does a HubSpot theme take?", a: "Usually 2-4 weeks, depending on the number of modules. You get the exact estimate before the start." },
    ],
    ctaTitle: "Need a custom HubSpot theme or module?",
    ctaLead: "First reply within 24 hours, with an estimate. No calls required.",
  },

  /* ---------- About ---------- */
  about: {
    meta: {
      title: "Yurii Kachan, AI Engineer | Kodo",
      description: "AI engineer from Ukraine with 6+ years in product development. AI agents, automations, web and mobile apps - built by one person.",
    },
    crumb: "About",
    title: "I'm Yurii - an AI engineer who ships.",
    lead: "I build AI into products and business processes - AI agents, automations and AI-powered web and mobile apps.",
    storyTitle: "Story",
    story: [
      "I started in 2019 building websites by hand - HTML, CSS, WordPress. Then came SaaS platforms, Chrome extensions and mobile apps for clients in the US, UK, Europe and Ukraine. After 6+ years and 50+ projects, I know where products break and how to keep them fast and stable.",
      "AI changed how I work. Agents now take most of the routine code, tests and checks. I spend my time on what matters: architecture, product decisions and quality. That's why I ship faster than before - without cutting corners.",
    ],
    expTitle: "Experience",
    expHead: ["Years", "Where", "What"],
    exp: [
      ["2025 - now", "Nject", "AI Chrome extension for 7 AI chats, live with paying users"],
      ["2024 - 2026", "SimplyNode, Natural Links", "Redesigns, a ~700-page migration, a SaaS platform with payments"],
      ["2023 - 2025", "SOAX", "Sole frontend engineer of the main site, HubSpot to Next.js"],
      ["2023 - 2024", "Ninjable", "Gamification platform UI, company site on HubSpot"],
      ["2019 - 2025", "Freelance", "Dozens of sites and apps for clients in the US, UK, Europe and Ukraine"],
    ],
    stackTitle: "Stack",
    stack: [
      ["AI", "OpenAI and Claude APIs, AI agents, MCP, automations"],
      ["Web", "TypeScript, React, Next.js, Node.js, NestJS, PostgreSQL, Prisma, Stripe"],
      ["Mobile", "React Native"],
      ["CMS", "Webflow, HubSpot CMS, WordPress, Storyblok"],
      ["Design", "Figma, UI/UX, design systems"],
    ],
    howTitle: "How I work",
    how: [
      ["Directly with you.", "No managers and no handoffs. You talk to the person who builds."],
      ["In writing.", "Telegram, Slack or email, with a first reply within 24 hours on business days. No calls required."],
      ["Hourly, with an estimate first.", "You see the hours for each part before we start."],
      ["Honest about AI.", "If AI isn't the right tool for your task, I'll say so."],
    ],
    ctaTitle: "Let's talk about your task",
  },

  /* ---------- Privacy ---------- */
  privacy: {
    meta: {
      title: "Privacy",
      description: "Privacy policy for kodo.build: what we collect when you use the contact form, analytics, and how to reach us.",
    },
    crumb: "Privacy",
    title: "Privacy policy",
    updated: "Last updated: May 9, 2026",
    whoTitle: "Who we are",
    whoBefore: "This site is operated by Kodo (“we”, “us”). Contact: via the channels listed on",
    whoLink: "the contact section",
    whoAfter: "of this website.",
    collectTitle: "What we collect",
    collect: [
      {
        strong: "Messages you send",
        text: "when you use our contact form, chat widget, or email, we receive the information you choose to provide (name, email, project details, etc.).",
      },
      {
        strong: "Technical data",
        text: "standard server and analytics data may include IP address, browser type, pages viewed, and approximate region. We use this to run and improve the site.",
      },
    ],
    sections: [
      {
        title: "How we use information",
        text: "We use your information to respond to inquiries, deliver services you request, and improve our website and offerings. We do not sell your personal data.",
      },
      {
        title: "Storage & third parties",
        text: "Forms and workflows may be processed through infrastructure or tools we use to operate the business (e.g. hosting, email, or CRM). Those providers process data on our behalf under their terms and appropriate safeguards.",
      },
      {
        title: "Cookies",
        text: "We may use cookies or local storage for essential site function and, where applicable, analytics. You can control cookies through your browser settings.",
      },
      {
        title: "Your rights",
        text: "Depending on where you live, you may have rights to access, correct, or delete personal data we hold, or to object to certain processing. Contact us using the details above and we will respond within a reasonable time.",
      },
      {
        title: "Changes",
        text: "We may update this policy occasionally. The “Last updated” date at the top will change when we do.",
      },
    ],
  },
};

export type Dict = typeof en;
export type ChromeDict = Dict["chrome"];
export type ServiceDict = Dict["react"];
