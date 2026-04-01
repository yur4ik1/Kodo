export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  tags: string[];
  content: string;
}

export const posts: BlogPost[] = [
  {
    slug: "soax-case-study",
    title:
      "How we migrated SOAX from HubSpot to Next.js and made it 3x faster",
    description:
      "A deep dive into how we rebuilt SOAX's marketing site from HubSpot to Next.js - cutting load times by 3x and boosting conversion rates.",
    date: "2026-03-15",
    readingTime: "5 min",
    tags: ["Case Study", "Next.js", "Performance"],
    content: `
<h2>The challenge</h2>
<p>SOAX had been running their marketing site on HubSpot for years. It worked - but barely. Pages took 6-8 seconds to load, the design felt dated, and every small change required navigating a maze of HubSpot modules. Their team was spending more time fighting the CMS than shipping content.</p>
<p>They came to us with a clear goal: <strong>rebuild the entire site on a modern stack, make it fast, and make it easy to maintain.</strong></p>

<h2>What we built</h2>
<ul>
<li>A fully custom Next.js marketing site with server-side rendering and static generation where it made sense</li>
<li>A headless CMS integration so the marketing team could still edit content without touching code</li>
<li>Optimized image pipeline with next/image and automatic WebP conversion</li>
<li>Custom analytics dashboard to track performance improvements in real time</li>
<li>Responsive design system built from scratch - mobile-first, conversion-focused</li>
</ul>

<h2>The result</h2>
<ul>
<li><strong>3x faster page load</strong> - average load time dropped from 6.2s to 1.8s</li>
<li><strong>42% increase in organic traffic</strong> within 3 months of launch</li>
<li><strong>28% improvement in conversion rate</strong> on key landing pages</li>
<li><strong>Core Web Vitals all green</strong> - LCP under 2s, CLS near zero, INP under 100ms</li>
<li><strong>Content publishing time cut by 80%</strong> - from hours to minutes</li>
</ul>

<h2>Tech stack used</h2>
<p>Next.js 14 with App Router, Tailwind CSS, Framer Motion for animations, Sanity as the headless CMS, Vercel for hosting with edge functions, and a custom CI/CD pipeline for preview deployments on every PR.</p>

<p>If your site is slow, outdated, or stuck on a platform that's holding you back - <strong>we can help.</strong> We've done it before, and we'd love to do it for you. <strong>Reach out and let's talk about your project.</strong></p>
`,
  },
  {
    slug: "webflow-vs-react",
    title:
      "Webflow vs React - how to choose the right tool for your project",
    description:
      "A practical guide to help you decide between Webflow and React for your next web project - based on real trade-offs, not hype.",
    date: "2026-03-10",
    readingTime: "4 min",
    tags: ["Webflow", "React", "Guide"],
    content: `
<h2>When to choose Webflow</h2>
<p>Webflow is a great fit when you need to move fast and your project is primarily content-driven. Here's when it shines:</p>
<ul>
<li><strong>Marketing sites and landing pages</strong> - launch in days, not weeks</li>
<li><strong>Content-heavy sites</strong> - blogs, portfolios, agency sites where the CMS matters</li>
<li><strong>Non-technical teams</strong> - your marketing team can edit without developers</li>
<li><strong>Budget-conscious projects</strong> - lower development cost, faster time to market</li>
<li><strong>SEO-focused pages</strong> - Webflow handles meta tags, sitemaps, and clean markup out of the box</li>
</ul>

<h2>When to choose React</h2>
<p>React (with Next.js) becomes the better choice when your project has complexity beyond what a visual builder can handle:</p>
<ul>
<li><strong>Web applications</strong> - dashboards, SaaS products, user portals</li>
<li><strong>Complex interactivity</strong> - real-time data, dynamic filtering, multi-step flows</li>
<li><strong>Third-party integrations</strong> - payment systems, APIs, authentication</li>
<li><strong>Scale requirements</strong> - thousands of pages, high traffic, performance-critical</li>
<li><strong>Custom business logic</strong> - anything beyond basic CRUD and content display</li>
</ul>

<h2>Can you use both?</h2>
<p>Absolutely - and we do this often. A common pattern we use: <strong>Webflow for the marketing site, React for the product.</strong> The marketing team gets a tool they can manage independently, and the engineering team gets the flexibility they need for the app.</p>
<p>The key is choosing based on your actual needs, not on what's trendy. Both tools are excellent - the difference is in the fit.</p>

<p>Not sure which one is right for your project? <strong>Send us a quick brief and we'll give you an honest recommendation - no strings attached.</strong></p>
`,
  },
  {
    slug: "how-we-build-sites-2026",
    title:
      "How we build websites in 2026 - AI tools, vibe coding, and what actually changed",
    description:
      "Our honest take on how AI tools changed our workflow - what we use, what we don't, and what still matters most.",
    date: "2026-03-05",
    readingTime: "4 min",
    tags: ["AI", "Process", "Webflow"],
    content: `
<h2>What changed</h2>
<p>The biggest shift in 2026 isn't a new framework - it's how we write code. AI tools went from "interesting experiment" to "daily driver" in about 12 months. We went from being skeptical to building entire component libraries with AI assistance.</p>
<p>But here's the thing most people get wrong: <strong>AI didn't replace the thinking. It replaced the typing.</strong> We still design systems, make architecture decisions, and obsess over UX. We just move faster through the implementation.</p>

<h2>Tools we use now</h2>
<ul>
<li><strong>Cursor</strong> - our primary code editor, with AI built into every keystroke</li>
<li><strong>v0 by Vercel</strong> - for rapid UI prototyping and component generation</li>
<li><strong>Claude &amp; GPT</strong> - for code review, debugging, and brainstorming architecture</li>
<li><strong>Figma with AI plugins</strong> - faster design iteration and auto-layout suggestions</li>
<li><strong>Webflow</strong> - still our go-to for marketing sites, now with better AI-assisted styling</li>
<li><strong>Next.js + Tailwind</strong> - the core stack hasn't changed, just how fast we build with it</li>
</ul>

<h2>What didn't change</h2>
<p>The fundamentals. Performance still matters. Accessibility still matters. Clean code still matters. A beautiful design that loads in 8 seconds is still a bad website. AI can generate code fast, but it can't tell you if your user flow makes sense or if your CTA placement will convert.</p>
<p>We still do code reviews. We still test on real devices. We still care about Core Web Vitals. The bar didn't get lower - <strong>the speed to reach it got faster.</strong></p>

<h2>The result for clients</h2>
<p>Projects that used to take 4-6 weeks now take 2-3. Not because we cut corners, but because the mundane parts - boilerplate, repetitive components, initial markup - happen in minutes instead of hours. That means more time for the things that actually matter: strategy, design polish, and performance optimization.</p>

<p>Want to see how we'd approach your project with our current workflow? <strong>Get in touch - we'll share a clear plan and timeline within 24 hours.</strong></p>
`,
  },
  {
    slug: "hubspot-vs-webflow",
    title:
      "HubSpot CMS vs Webflow - which one is right for your marketing team?",
    description:
      "A practical comparison of HubSpot CMS and Webflow - when each platform makes sense and how to choose based on your team's workflow.",
    date: "2026-03-20",
    readingTime: "4 min",
    tags: ["HubSpot", "Webflow", "Guide"],
    content: `
<h2>When to choose HubSpot CMS</h2>
<p>HubSpot CMS is the natural choice when your team is already embedded in the HubSpot ecosystem. Here's when it makes the most sense:</p>
<ul>
<li><strong>Your team already uses HubSpot for CRM and marketing</strong> - everything lives in one place: contacts, emails, landing pages, and analytics</li>
<li><strong>You need deep marketing automation</strong> - smart content, personalization, A/B testing, and workflows built into the CMS</li>
<li><strong>Sales and marketing need to be tightly connected</strong> - form submissions, lead scoring, and pipeline management are native</li>
<li><strong>Enterprise company with complex workflows</strong> - multi-team permissions, content staging, and approval flows</li>
</ul>

<h2>When to choose Webflow</h2>
<p>Webflow shines when design flexibility and development speed are your top priorities:</p>
<ul>
<li><strong>You need maximum design flexibility</strong> - pixel-perfect control over every element without platform constraints</li>
<li><strong>Smaller team without HubSpot ecosystem</strong> - no need to pay for the full HubSpot suite just for a website</li>
<li><strong>Budget is more limited</strong> - Webflow hosting starts much lower than HubSpot CMS Hub</li>
<li><strong>Speed of development matters</strong> - visual development means faster iteration and lower development costs</li>
</ul>

<h2>What about custom modules?</h2>
<p>Both platforms support custom development, and this is where things get interesting. HubSpot modules can be built with any functionality your team needs - from simple content blocks to complex interactive tools like pricing calculators, ROI calculators, and dynamic product demos.</p>
<p>Webflow has its own component system and interactions engine. The trade-off: Webflow gives you more visual control out of the box, while HubSpot gives you deeper integration with marketing and sales data.</p>

<h2>Our experience</h2>
<p>We've built on both platforms extensively and have even migrated clients in both directions - from HubSpot to modern stacks like Next.js, and from other platforms to HubSpot when the CRM integration made it the right choice.</p>
<p>The right platform depends on your team's workflow, not just the website. If your marketing team lives in HubSpot every day, fighting against that by using a separate CMS creates friction. If you need maximum design freedom and don't need the HubSpot ecosystem, Webflow will get you there faster and cheaper.</p>

<p>Not sure which platform is right for you? <strong>Send us a quick message and we'll give you an honest recommendation based on your specific situation - no strings attached.</strong></p>
`,
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getAllPosts(): BlogPost[] {
  return posts;
}
