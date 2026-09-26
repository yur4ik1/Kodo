import { en } from "@/i18n/en";
import { localePath } from "@/i18n/config";
import { getAllPosts } from "@/lib/blog";
import { CONTACT } from "@/lib/site";

/* /llms.txt (llmstxt.org): a plain-markdown brief of the studio for AI
   assistants. Built from the same copy as the site, so it can't drift. */
export const dynamic = "force-static";

const BASE = "https://kodo.build";

export function GET() {
  const h = en.home;
  const services = h.services.items.map((s) => `- **${s.title}** (${s.label.toLowerCase()}): ${s.desc}`).join("\n");
  const faq = h.faq.items.map((f) => `- **${f.q}** ${f.a}`).join("\n");
  const posts = getAllPosts()
    .map((p) => `- [${p.title}](${BASE}/blog/${p.slug}): ${p.description}`)
    .join("\n");
  const page = (path: string, title: string, note: string) =>
    `- [${title}](${BASE}${localePath("en", path)}) · [українською](${BASE}${localePath("uk", path)}): ${note}`;

  const body = `# Kodo

> Kodo (kodo.build) is a senior-led design and engineering studio for Webflow, HubSpot CMS and React / Next.js, founded by Yurii Kachan (Юрій Качан), a senior full-stack and frontend developer from Ukraine. Kodo designs and builds fast, conversion-focused marketing sites and web apps for companies: turnkey UI/UX plus build, or development from an approved design. Every project gets a written scope and a fixed quote within 24 hours of a short brief.

The site is available in English and Ukrainian (/uk). Work is async-first (Notion notes, Loom videos), with scope, deliverables and revision rounds agreed in writing before work starts. Kodo works with clients worldwide.

## Founder

- **Yurii Kachan** (Юрій Качан): founder and lead developer of Kodo; senior full-stack and frontend developer from Ukraine. Stack: TypeScript, React, Next.js, Node.js, NestJS, Angular, Webflow, HubSpot. LinkedIn: ${CONTACT.linkedin}

## Services

${services}

## Case studies

- **SimplyNode** (simplynode.io): ${h.work.simplynode.text} ~700 pages migrated with zero lost URLs, PageSpeed on mobile from 37 to 90+, Core Web Vitals passed for real users (LCP 2 s, INP 195 ms, CLS 0), 163 CMS blocks for editors.
- **SOAX** (soax.com), a founder's project from before Kodo: ${h.work.soax.text}
- **Prompt Copilot** (prompt-copilot.ai): ${h.work.projects[0].desc}
- **Ninjable** (ninjable.io): ${h.work.projects[1].desc}
- **TIA** (tia.gr): ${h.work.projects[2].desc}

## FAQ

${faq}

## Pages

${page("/", "Home", "overview, services, case studies, process, FAQ")}
${page("/webflow-development", "Webflow development", "Webflow design and development for marketing sites")}
${page("/react-development", "React & Next.js development", "SaaS interfaces, dashboards and web apps")}
${page("/hubspot-development", "HubSpot development", "custom HubSpot themes and modules")}
${page("/about", "About Kodo and Yurii Kachan", "the studio, its founder and how we work")}

## Blog

${posts}

## Contact

- Start a project or request a free audit: ${BASE}/#contact
- Email: ${CONTACT.email}
- Telegram: ${CONTACT.telegram}
- WhatsApp: ${CONTACT.whatsapp}
- LinkedIn: ${CONTACT.linkedin}
`;

  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
