/* English copy for every localized page. uk.ts mirrors this shape (type Dict).
   Only visible text lives here: icons, links, images and form values stay in
   the components, matched to these entries by position. */

export const en = {
  /* ---------- Chrome shared by every page (header, footer, modal…) ---------- */
  chrome: {
    skip: "Skip to content",
    homeLabel: "Kodo, home",
    topLabel: "Kodo, back to top",
    nav: {
      label: "Main navigation",
      mobileLabel: "Mobile navigation",
      services: "Services",
      work: "Work",
      process: "Process",
      faq: "FAQ",
      contact: "Contact",
      blog: "Blog",
      about: "About",
      start: "Start a project",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    /* Webflow, React, HubSpot — in SERVICE_PAGES order */
    services: [
      { title: "Webflow Websites", sub: "For fast launch" },
      { title: "Custom React Apps", sub: "For scale" },
      { title: "HubSpot Themes & Modules", sub: "HubSpot" },
    ],
    lang: {
      label: "Language",
      en: "English",
      uk: "Українська",
    },
    footer: {
      blurb:
        "Webflow sites, React products and HubSpot themes. Scoped in writing, then shipped fast so you can run them without us.",
      explore: "Explore",
      pages: "Pages",
      sectionsLabel: "Footer sections",
      pagesLabel: "Footer pages",
      links: { about: "About", webflow: "Webflow", react: "React", hubspot: "HubSpot", blog: "Blog", privacy: "Privacy" },
      rights: "All rights reserved.",
      built: "Built in Ukraine · Available worldwide",
    },
    breadcrumbs: { label: "Breadcrumb", home: "Home" },
    modal: {
      titleProject: "Start a project",
      titleAudit: "Get a free audit",
      subProject: "Tell us the goal. We’ll reply within 24 hours with a written scope and a fixed quote.",
      subAudit: "Share your site. We’ll reply with what’s slowing it down and what to fix first.",
      close: "Close",
      requestType: "Request type",
      tabProject: "Start a project",
      tabAudit: "Free audit",
      name: "Name",
      namePh: "John Doe",
      email: "Work email",
      emailPh: "john@company.com",
      website: "Website",
      websitePh: "https://yourwebsite.com",
      problem: "Main problem",
      type: "Project type",
      budget: "Budget",
      brief: "Brief",
      briefPh: "Goals, audience, links, whether you have Figma or need UI/UX, timeline, must-have pages or integrations…",
      contact: "Preferred contact",
      whatsapp: "WhatsApp number",
      whatsappPh: "+1 234 567 8900",
      telegram: "Telegram username",
      telegramPh: "@username",
      /* labels for the option values in ContactModal (same order) */
      types: [
        "Landing page",
        "Multi-page site",
        "React app",
        "HubSpot theme",
        "HubSpot custom module",
        "Design + Development",
        "Custom project",
        "Not sure yet",
      ],
      budgets: ["< $1,000", "$1,000 - $3,000", "$3,000 - $8,000", "$8,000+"],
      problems: ["Slow loading", "Low conversions", "Outdated design", "Not mobile friendly", "Other"],
      methods: ["Email", "WhatsApp", "Telegram"],
      errors: {
        name: "Please add your name.",
        email: "Please enter a valid email.",
        website: "Please add your website address.",
        brief: "Please add a short brief.",
        whatsapp: "Please add your WhatsApp number.",
        telegram: "Please add your Telegram username.",
        server: "Something went wrong. Try emailing us directly.",
      },
      sending: "Sending…",
      sendProject: "Send brief",
      sendAudit: "Send for audit",
      note: "First reply within 24 hours on business days. No calls required.",
      sentTitle: "Message sent",
      sentText: "We’ll get back to you within 24 hours.",
    },
    exit: {
      close: "Close",
      title: "Before you go…",
      textBefore: "Get a",
      textStrong: "free website audit",
      textAfter: ": we’ll review your site’s performance, SEO and conversion potential. No strings attached.",
      cta: "Get my free audit",
      dismiss: "No thanks, I’m just browsing",
    },
    faq: {
      eyebrow: "FAQ",
      cta: "Still have questions? Let’s talk",
    },
  },

  /* ---------- Homepage ---------- */
  home: {
    meta: {
      title: "Kodo | Design-led Webflow, HubSpot and React studio",
      description:
        "Webflow, HubSpot and Next.js studio founded by Yurii Kachan. SimplyNode: ~700 pages moved to Next.js, mobile PageSpeed 37 → 90+. Fixed quote within 24h.",
      ogDescription:
        "Webflow, HubSpot and Next.js builds that stay fast: SimplyNode went from PageSpeed 37 to 90+ on mobile across ~700 pages. Fixed quote within 24 hours.",
    },
    hero: {
      badge: "Senior-led studio",
      stack: "Webflow · HubSpot · React",
      title1: "Measured speed,",
      title2: "not slide decks.",
      lead: "Design and engineering for teams that care about Core Web Vitals, conversion, and shipping on a deadline.",
      start: "Start a project",
      work: "See our work",
      note: "You work with people who write the scope and ship the code.",
      featured: "Featured case",
      score: "PageSpeed 90+",
      caseText: "Webflow → Next.js + Storyblok. Redesigned and rebuilt from scratch, hundreds of pages.",
      statPages: "pages migrated",
      statSpeed: "PageSpeed on mobile",
      viewCase: "View the case",
      points: [
        "Core Web Vitals passed for real users",
        "Zero lost URLs, SEO kept intact",
        "163 CMS blocks editors build pages with",
      ],
      /* side screenshots: Prompt Copilot, Ninjable */
      shotTags: ["AI Chrome extension", "HubSpot theme"],
    },
    clients: { title: "Shipped for" },
    services: {
      eyebrow: "What we do",
      title: "Systems you can run without us",
      lead: "Marketing sites, HubSpot themes and React products. Scoped in writing, then shipped with performance and CMS ergonomics built in.",
      quote: "Get a scoped quote",
      more: "Learn more",
      moreAbout: "about",
      /* Webflow, React, HubSpot, Turnkey, Retainer */
      items: [
        {
          label: "For fast launch",
          title: "Webflow Websites",
          desc: "Marketing sites with optional UI/UX, or a pixel-perfect build from your handoff. Weeks, not months.",
          tags: ["Fast and responsive", "Easy to manage", "Built for conversions"],
        },
        {
          label: "For scale",
          title: "Custom React Apps",
          desc: "When your product needs more than a simple website: dashboards, SaaS interfaces, internal tools.",
          tags: ["Scalable architecture", "Integrations & logic", "Long-term growth"],
        },
        {
          label: "HubSpot",
          title: "HubSpot Themes & Modules",
          desc: "Custom HubSpot themes and modules. Design and build together, or implementation from approved files.",
          tags: ["Custom themes", "Custom modules", "HubSpot CMS"],
        },
        {
          label: "Turnkey",
          title: "Design & Development",
          desc: "End to end: discovery, UI/UX, build and launch. Or dev-only when your design is already signed off.",
          tags: ["UI/UX design", "Webflow or React", "Ready to launch"],
        },
        {
          label: "Ongoing support",
          title: "Maintenance & Retainer",
          desc: "We keep your product running so you don’t have to think about it. Updates, features, fixes, performance.",
          tags: ["Updates & improvements", "Performance", "Long-term support"],
        },
      ],
      cta: {
        title: "Not sure what you need?",
        text: "Tell us the goal. We’ll scope the fastest path and send a fixed quote within 24 hours.",
        button: "Get a scoped quote",
      },
    },
    work: {
      eyebrow: "Selected work",
      title: "Real launches, not mockups",
      lead: "Shipped products, not slides. Real numbers from real launches.",
      simplynode: {
        badge: "Featured case study",
        stack: "Webflow → Next.js + Storyblok",
        subtitle: "A large-scale Webflow to Storyblok migration, rebuilt from scratch",
        text: "A proxy provider’s site with hundreds of pages, moved off Webflow onto Next.js and Storyblok together with a full redesign. Designed and built from zero, content migrated by script, every URL kept.",
        stats: ["pages migrated, zero lost URLs", "PageSpeed on mobile, up from 37", "CMS blocks for editors"],
        vitals: "Core Web Vitals passed · real users, mobile",
        visit: "Visit simplynode.io",
        similar: "Plan a similar migration",
      },
      soax: {
        badge: "Founder’s project",
        stack: "Next.js · Headless CMS",
        subtitle: "From slow HubSpot to a fast Next.js marketing site",
        text: "Before Kodo, our founder led this rebuild as SOAX’s developer: the marketing site moved off HubSpot onto Next.js with a headless CMS, for faster pages and an editing flow the marketing team could run on their own.",
        read: "Read the story",
        similar: "Plan a similar rebuild",
      },
      /* Prompt Copilot, Ninjable, TIA */
      projects: [
        {
          tags: "React · Chrome extension",
          desc: "AI Chrome extension and React dashboard with authentication, billing flow and a modular architecture across multiple platforms.",
          hl: ["Multi-platform logic", "Billing integration", "Maintainable code"],
        },
        {
          tags: "HubSpot · Custom modules",
          desc: "HubSpot-powered marketing site for a gamified HR platform: custom theme, reusable modules and CMS-driven content.",
          hl: ["Custom HubSpot theme", "Reusable modules", "CMS-driven content"],
        },
        {
          tags: "HubSpot · Custom theme",
          desc: "Creative agency site on HubSpot CMS with a fully custom theme, expressive visuals, playful interactions and easy editing.",
          hl: ["Custom HubSpot theme", "Interactive modules", "Easy content editing"],
        },
      ],
      visit: "Visit",
      newTab: "(opens in a new tab)",
      cta: {
        label: "Your product next",
        title: "Let’s build yours",
        text: "Send a short brief. We reply within 24 hours with a fixed scope and price.",
        button: "Start a project",
      },
    },
    studio: {
      eyebrow: "Who you work with",
      title: "Pretty is easy. Fast, measurable and maintainable is the job.",
      lead: "Small by design: you talk to the same person from brief through launch. We treat UX, performance and conversion as one system, not three handoffs. If it wins in Figma but fails Lighthouse or edits, we’re not done.",
      principles: [
        {
          title: "Scope you can trust",
          text: "Every engagement starts with a written plan: what we build, what success looks like, and how many revision rounds you get. No mystery line items.",
        },
        {
          title: "Speed without corner-cutting",
          text: "We optimize for fast launches and Core Web Vitals. Performance, accessibility and maintainable code are the default, not upsells.",
        },
        {
          title: "After launch",
          text: "Packages include post-launch support windows. Need a longer partnership? We do retainers when it makes sense for both sides.",
        },
      ],
      quote:
        "“One of the most skilled and reliable developers I’ve worked with. He never once said something wasn’t possible without fully exploring all options.”",
      author: "Jake Cornish",
      authorRole: "CIM Qualified Marketing Specialist, B2B Tech SaaS",
      verify: "Verify on LinkedIn",
      figure: {
        alt: "Yurii Kachan, founder of Kodo",
        name: "Yurii Kachan",
        role: "Founder, Kodo",
        linkedin: "Yurii Kachan on LinkedIn",
        seniorLed: "Senior-led",
        briefLaunch: "Brief → launch",
        reply: "first reply on business days",
      },
    },
    process: {
      eyebrow: "Process",
      title: "Async by default. No meeting theatre.",
      lead: "Clear steps, fast execution and zero unnecessary complexity. Updates come as Notion notes and Loom videos, so you always know what’s happening without scheduling calls.",
      noteStrong: "What you can expect:",
      noteText:
        "a first substantive reply within 24 hours on business days, scope and deliverables in writing before we invoice, and revision rounds exactly as agreed.",
      cta: "Start a project",
      steps: [
        { title: "Quick audit", text: "We analyze your needs and current setup." },
        { title: "Clear plan", text: "Written scope: UX/UI if needed, build, milestones and revision rounds." },
        { title: "Design & build", text: "UI/UX when required, then implementation. Performance and conversion stay non-negotiable." },
        { title: "Launch", text: "Your site or product goes live: documented, tested and ready to perform." },
        { title: "Support", text: "We stay with you if needed: updates, fixes and new features on a retainer." },
      ],
    },
    faq: {
      title: "Common questions",
      lead: "Timelines, quotes, and how we run design and development engagements.",
      items: [
        {
          q: "Do I need a finished design file (e.g. Figma) to start?",
          a: "No. We offer full turnkey design and development, from goals and references through UI/UX and build, or implementation only when your Figma or other handoff is already approved. Scope, timeline and revision rounds are fixed in writing before work begins.",
        },
        {
          q: "How much does a website cost?",
          a: "It depends on scope: the number of pages, integrations, and whether you need UI/UX or build only. Send a short brief and we reply within 24 hours with a fixed quote, locked in writing before work starts.",
        },
        {
          q: "How long does it take?",
          a: "Landing page: 7-10 days. Multi-page site: 2-3 weeks. React app: 3-5 weeks. We always agree on a deadline upfront.",
        },
        {
          q: "How do design and development work together?",
          a: "We scope UI/UX and engineering as one roadmap. Hire us for a full turnkey engagement, or for development only when your design is ready. Deliverables and revision rounds are agreed before kickoff, with no surprise add-ons.",
        },
        {
          q: "Do you offer ongoing support?",
          a: "Yes. We have monthly retainer plans for updates, improvements and new features.",
        },
        {
          q: "How do we communicate during the project?",
          a: "Via Notion and Loom updates. You always know what is happening without scheduling calls.",
        },
      ],
    },
    contact: {
      eyebrow: "Get in touch",
      title: "Let’s build something that actually works",
      lead: "Turnkey design and build, or dev-only from your handoff. A fixed quote and first reply within 24 hours, no calls required.",
      audit: "Get a free audit",
      start: "Start your project",
      promises: ["No hidden fees", "24h first reply", "50+ projects delivered"],
      direct: "Or reach out directly",
      email: "Email",
    },
  },

  /* ---------- Service pages ---------- */
  service: {
    start: "Start a project",
    work: "See our work",
    audit: "Get a free audit",
    featuresEyebrow: "What you get",
    audienceEyebrow: "Who is this for",
    processEyebrow: "Process",
    faqTitle: "Questions? Answers.",
    ctaEyebrow: "Get started",
    ctaStart: "Start your project",
  },
  webflow: {
    meta: {
      title: "Webflow Design & Development for Startups",
      description:
        "Webflow design and development: turnkey UI/UX and build, or pixel-perfect dev from your Figma. CMS, interactions. Landing page ~7 days, multi-page ~2 weeks.",
      ogTitle: "Webflow Design & Development | Kodo",
      ogDescription:
        "Webflow sites: design + development or build from handoff. CMS, motion, SEO-minded markup. Fast timelines, fixed scope.",
    },
    crumb: "Webflow Development",
    eyebrow: "Webflow development",
    title: "Pixel-perfect Webflow sites.",
    accent: "Launched in weeks.",
    lead: "Fast, responsive Webflow sites-CMS, motion, and clean structure. Bring Figma or another handoff, or hire us for UI/UX plus build in one roadmap.",
    trust: ["7-14 days delivery", "Handoff or turnkey UX", "CMS setup", "Animations", "SEO-ready"],
    featuresTitle: "Everything you need to launch",
    features: [
      {
        title: "UI in Webflow",
        description:
          "Pixel-perfect implementation from Figma or other handoffs-or we design screens and ship the full site when you need turnkey delivery.",
      },
      {
        title: "CMS & interactions",
        description: "Blog, portfolio, dynamic pages - we set up CMS so your team can manage content without touching code.",
      },
      {
        title: "Fast turnaround",
        description: "Landing page in 7 days. Multi-page site in 2 weeks. We always agree on a deadline upfront.",
      },
    ],
    audienceTitle: "Built for teams that move fast",
    audience: [
      "Startups launching a marketing site",
      "SaaS companies redesigning their homepage",
      "Teams with an approved design file ready to build",
      "Founders who want UI/UX and Webflow delivery in one fixed scope",
    ],
    processTitle: "From approved UI to live Webflow-fast",
    processLead: "A clear, efficient process - you always know what's happening.",
    steps: [
      {
        title: "Brief or design handoff",
        text: "Share goals, references, or finalized Figma-we align on scope, sitemap, and CMS needs before build.",
      },
      { title: "We review and send a proposal in 24h", text: "Clear scope, timeline, and price - no guesswork." },
      { title: "Development starts - daily async updates", text: "You see progress every day via Notion and Loom." },
      { title: "You review and request changes", text: "We iterate until everything is exactly right." },
      { title: "We launch", text: "Your site goes live - fast, responsive, and SEO-ready." },
    ],
    faq: [
      {
        q: "Do I need a finished design file to start?",
        a: "No. We often build from approved Figma files, but we also run turnkey projects where we handle UI/UX before development. Everything-deliverables, rounds, timeline-is agreed in writing first.",
      },
      {
        q: "Can you work with my existing Webflow site?",
        a: "Yes - we can extend, redesign, or optimize existing Webflow projects. We’ll review your current setup and propose the best path forward.",
      },
      {
        q: "Do you set up the CMS?",
        a: "Absolutely. We set up collections, templates, and a content workflow your team can manage without code.",
      },
    ],
    ctaTitle: "Ready to launch your Webflow site?",
    ctaLead: "A fixed quote and first response within 24 hours. No calls required.",
  },
  react: {
    meta: {
      title: "React & Next.js Development for SaaS and Startups",
      description:
        "React and Next.js development: dashboards, SaaS sites, auth, Stripe, Supabase. UI/UX when you need it, or build from your design system. Typically 3-5 weeks.",
      ogTitle: "React & Next.js Development | Kodo",
      ogDescription:
        "Next.js and React: UX-led product work or implementation from your system. Integrations, performance, documentation.",
    },
    crumb: "React Development",
    eyebrow: "React development",
    title: "Custom React apps.",
    accent: "Built to scale.",
    lead: "We build React and Next.js web apps for startups and SaaS - from MVP to production, with clean code, real integrations, and fast delivery.",
    trust: ["3-5 weeks delivery", "React / Next.js", "Supabase", "Stripe", "OAuth", "TypeScript"],
    featuresTitle: "Production-ready from day one",
    features: [
      {
        title: "SaaS interfaces",
        description:
          "Dashboards, admin panels, and customer-facing UIs-UX-led when you need it, or built to match your design system.",
      },
      {
        title: "Full-stack integrations",
        description: "Supabase, Stripe, OAuth, third-party APIs - we wire up the backend so everything just works.",
      },
      {
        title: "Clean, scalable code",
        description: "TypeScript, modular architecture, tested components - built for your team to maintain and extend.",
      },
    ],
    audienceTitle: "Built for teams that need real software",
    audience: [
      "SaaS founders building their first product",
      "Startups that need more than a website",
      "Teams migrating from legacy tech to modern stack",
    ],
    casesEyebrow: "Case study",
    casesTitle: "Results that speak for themselves",
    /* SimplyNode, Prompt Copilot */
    cases: [
      {
        title: "SimplyNode - Webflow to Next.js at scale",
        body: "A proxy provider’s site with ~700 pages moved from Webflow to Next.js and Storyblok, redesigned from scratch. PageSpeed on mobile went from 37 to 90+, with Core Web Vitals passed for real users.",
        tags: ["Next.js", "Storyblok", "Performance"],
        cta: "Visit simplynode.io",
      },
      {
        title: "Prompt Copilot - AI extension and dashboard",
        body: "An AI Chrome extension and React dashboard with authentication, a billing flow and a modular architecture shared across platforms.",
        tags: ["React", "Chrome extension", "Billing"],
        cta: "Visit prompt-copilot.ai",
      },
    ],
    processTitle: "Structured sprints. Real progress.",
    processLead: "We work in focused cycles - you see real output every week.",
    steps: [
      { title: "Discovery call", text: "We understand your product, users, and technical requirements." },
      { title: "Architecture & proposal", text: "You get a clear plan - tech stack, timeline, and milestones." },
      { title: "Sprint-based development", text: "We build in weekly sprints with demos and async updates." },
      { title: "Testing & iteration", text: "QA, performance testing, and your feedback baked into every cycle." },
      { title: "Launch & handoff", text: "Deployed, documented, and ready for your team to own." },
    ],
    faq: [
      {
        q: "Do you design the product UI or only build it?",
        a: "Both. We can lead UX/UI for dashboards and marketing surfaces, or build strictly from your components and design system. Roles and deliverables are defined in the proposal.",
      },
      {
        q: "What tech stack do you use?",
        a: "React and Next.js with TypeScript. For backends we typically use Supabase or custom Node.js APIs. Payments go through Stripe. We pick the best tools for your project - no unnecessary complexity.",
      },
      {
        q: "Can you migrate our existing app?",
        a: "Yes. We’ve migrated apps from WordPress, legacy PHP, and older React codebases to modern Next.js. We audit your current setup, plan the migration path, and execute without downtime.",
      },
      {
        q: "Do you offer ongoing support after launch?",
        a: "Absolutely. We offer monthly retainer plans for bug fixes, new features, and performance improvements. Most clients stay with us after launch.",
      },
    ],
    ctaTitle: "Ready to build your React app?",
    ctaLead: "A fixed quote and first response within 24 hours. No calls required.",
  },
  hubspot: {
    meta: {
      title: "HubSpot Theme, Module & CMS Development",
      description:
        "Custom HubSpot themes and modules: UX/UI plus build, or development from approved designs. Marketer-friendly templates on HubSpot CMS, delivered fast.",
      ogTitle: "HubSpot Themes & Custom Modules | Kodo",
      ogDescription:
        "Custom HubSpot CMS themes and modules. Full-service UX or dev from handoff. Marketing-ready templates.",
    },
    crumb: "HubSpot Development",
    eyebrow: "HubSpot development",
    title: "Custom HubSpot themes and modules.",
    accent: "Built to your exact design.",
    lead: "HubSpot themes and modules from approved UI-or turnkey UX plus implementation. Your marketing team gets editable, on-brand templates without fighting the CMS.",
    trust: ["Custom themes", "Custom modules", "Any functionality", "Handoff or turnkey UX", "HubSpot CMS"],
    featuresTitle: "Everything you need to launch",
    features: [
      {
        title: "Custom HubSpot themes",
        description:
          "Themes from approved design files-or we pair UX/UI with HubSpot implementation when you need the full package.",
      },
      {
        title: "Custom modules",
        description:
          "Need specific functionality? We build custom HubSpot modules - pricing tables, interactive tools, dynamic content, anything you need.",
      },
      {
        title: "Full-service delivery",
        description:
          "From signed-off UI to live HubSpot: implementation, custom modules, and CMS setup-async updates the whole way.",
      },
    ],
    audienceTitle: "Built for teams that move fast",
    audience: [
      "Marketing teams that need custom HubSpot templates",
      "Companies migrating to HubSpot CMS",
      "Businesses that need custom modules with specific functionality",
      "Agencies looking for a HubSpot development partner",
    ],
    buildEyebrow: "What we build",
    buildTitle: "From templates to custom tools",
    build: [
      "Themes from design handoff or turnkey UX",
      "Landing page templates",
      "Blog and resource center templates",
      "Custom pricing modules",
      "Interactive product demos",
      "Dynamic content modules",
      "Form and conversion modules",
      "Navigation and header modules",
      "Footer modules",
      "Any custom functionality you need",
    ],
    processTitle: "From signed-off UI to live HubSpot",
    processLead: "A clear, efficient process - you always know what's happening.",
    steps: [
      {
        title: "Brief, references, or design handoff",
        text: "Share goals, brand references, or finalized files-we define templates, modules, and CMS behavior before build.",
      },
      { title: "We review and send a proposal in 24h", text: "Clear scope, timeline, and price - no guesswork." },
      { title: "We build the theme or module", text: "Development with regular async updates so you always know what's happening." },
      { title: "You test in HubSpot sandbox", text: "Review everything in your own HubSpot environment before going live." },
      {
        title: "We launch and hand off with documentation",
        text: "Your team gets full documentation so they can manage everything independently.",
      },
    ],
    case: {
      badge: "Founder’s project",
      title: "SOAX - migrated from HubSpot to Next.js",
      body: "We know HubSpot from both sides: we build on it, and before Kodo our founder moved SOAX off it as their developer when they needed more flexibility. So we can tell you honestly when HubSpot is the right tool and when it’s not.",
      tags: ["Next.js", "HubSpot", "Migration"],
      cta: "Read the story",
    },
    faq: [
      {
        q: "Do you only build from Figma?",
        a: "No. We frequently implement from Figma or other specs, and we also run turnkey engagements where we shape UX/UI before HubSpot development. The proposal always states what is design versus dev.",
      },
      {
        q: "Can you match complex layouts in HubSpot?",
        a: "Yes-custom themes and modules support sophisticated marketing layouts. Share your handoff or references and we’ll confirm feasibility in the proposal.",
      },
      {
        q: "Can you build custom functionality in HubSpot?",
        a: "Yes. We build custom modules with any functionality-interactive tools, dynamic content, custom forms, pricing calculators, and more.",
      },
      {
        q: "Do you work with existing HubSpot sites?",
        a: "Yes. We can add new modules to your existing HubSpot site or rebuild the entire theme from scratch.",
      },
      {
        q: "How long does a HubSpot theme take?",
        a: "A single landing page template: 7-10 days. Full theme with multiple templates: 3-4 weeks. Individual custom module: 3-5 days.",
      },
    ],
    ctaTitle: "Need a custom HubSpot theme or module?",
    ctaLead: "Tell us what you need - we'll get back within 24 hours with a fixed quote.",
  },

  /* ---------- About ---------- */
  about: {
    meta: {
      title: "Yurii Kachan, founder of Kodo: about the studio",
      description:
        "Kodo is a Webflow, HubSpot and Next.js studio founded by Yurii Kachan, a senior full-stack developer from Ukraine. How we scope, work async and ship fast.",
    },
    crumb: "About",
    eyebrow: "Kodo",
    title: "Built for teams who want a site that performs - not a six-month deck.",
    lead: "We are a senior-led studio for UI/UX and engineering on Webflow, HubSpot, and React / Next.js. Engagements can be full turnkey (brief to launch) or implementation-only when your design is approved - you work directly with people who ship, with scope fixed before kickoff.",
    studioEyebrow: "Who you work with",
    studioTitle: "Yurii Kachan - founder & lead",
    studioText:
      "Kodo was founded by Yurii Kachan (Юрій Качан), a senior full-stack and frontend developer from Ukraine. Small by design: you talk to the same person from brief through launch. No pitch deck team that disappears after the sale.",
    stackLabel: "Stack",
    linkedin: "LinkedIn (verify before you hire)",
    principlesEyebrow: "Principles",
    principlesTitle: "How we work",
    principles: [
      {
        title: "Scope you can trust",
        body: "Every engagement starts with a written plan: what we build, what success looks like, and how many revision rounds you get. No mystery line items.",
      },
      {
        title: "Speed without corner-cutting",
        body: "We optimize for fast launches and Core Web Vitals - performance, accessibility, and maintainable code are part of the default, not upsells.",
      },
      {
        title: "Async-first, always clear",
        body: "We work in writing so decisions are documented. First substantive reply within 24 hours on business days for new inquiries.",
      },
      {
        title: "After launch",
        body: "Packages include post-launch support windows where listed. Need a longer partnership? We do retainers when it makes sense for both sides.",
      },
    ],
    proof: {
      badge: "Proof of delivery",
      title: "SimplyNode: ~700 pages from Webflow to Next.js + Storyblok",
      cta: "View the case",
    },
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
