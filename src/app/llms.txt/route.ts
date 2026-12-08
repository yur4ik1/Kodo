import { en } from "@/i18n/en";
import { localePath } from "@/i18n/config";
import { getAllPosts } from "@/lib/blog";
import { CONTACT } from "@/lib/site";

/* /llms.txt (llmstxt.org): a plain-markdown brief of the site for AI
   assistants. Built from the same copy as the site, so it can't drift. */
export const dynamic = "force-static";

const BASE = "https://kodo.build";

export function GET() {
  const h = en.home;
  const a = en.about;
  const services = h.services.items.map((s) => `- **${s.title}**: ${s.desc}`).join("\n");
  const cases = h.work.cases.map((c) => `- **${c.title}**: ${c.text}`).join("\n");
  const faq = h.faq.items.map((f) => `- **${f.q}** ${f.a}`).join("\n");
  const posts = getAllPosts()
    .map((p) => `- [${p.title}](${BASE}/blog/${p.slug}): ${p.description}`)
    .join("\n");
  const page = (path: string, title: string, note: string) =>
    `- [${title}](${BASE}${localePath("en", path)}) · [українською](${BASE}${localePath("uk", path)}): ${note}`;

  const body = `# Kodo

> Kodo (kodo.build) is the work of Yurii Kachan (Юрій Качан), an AI engineer from Ukraine with 6+ years in product development. ${a.lead} He works alone and directly with clients, in writing, hourly with an estimate in hours before the start. First reply within 24 hours on business days; no calls required.

The site is available in English and Ukrainian (/uk).

## About

${a.story.join("\n\n")}

Stack: ${a.stack.map(([k, v]) => `${k}: ${v}`).join("; ")}. LinkedIn: ${CONTACT.linkedin}

## Services

${services}

## Selected work

${cases}

## FAQ

${faq}

## Pages

${page("/", "Home", "what I build, selected work, process, FAQ")}
${page("/ai-development", "AI development", "AI assistants, agents, automations and LLM integrations")}
${page("/mobile-app-development", "Mobile app development", "iOS and Android apps with React Native and AI features")}
${page("/react-development", "React & Next.js development", "SaaS products, dashboards and MVPs")}
${page("/webflow-development", "Webflow development", "Webflow design and development")}
${page("/hubspot-development", "HubSpot development", "custom HubSpot themes and modules")}
${page("/about", "About Yurii Kachan", "story, experience, stack and how I work")}

## Blog

${posts}

## Contact

- Telegram: ${CONTACT.telegram}
- Email: ${CONTACT.email}
- WhatsApp: ${CONTACT.whatsapp}
- LinkedIn: ${CONTACT.linkedin}
`;

  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
