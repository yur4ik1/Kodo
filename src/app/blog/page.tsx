import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import { getDict } from "@/i18n";
import { getAllPosts } from "@/lib/blog";

const posts = getAllPosts();
const t = getDict("en");

const dateFmt = (d: string) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

export default function BlogPage() {
  return (
    <SiteShell locale="en" chrome={t.chrome}>
      <PageHero
        crumbs={[{ label: "Blog" }]}
        crumbHome={{ label: t.chrome.breadcrumbs.home, href: "/" }}
        crumbLabel={t.chrome.breadcrumbs.label}
        eyebrow="Blog"
        title="Insights on web development, AI tools, and building for startups."
        size="md"
      />

      <section
        aria-label="Articles"
        className="mx-auto max-w-[1200px] px-[clamp(16px,4vw,40px)] pt-[clamp(72px,9vw,120px)] pb-[clamp(96px,12vw,160px)]"
      >
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-4">
          {posts.map((post, i) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              data-spot
              data-reveal={i % 2}
              className="k-card group flex flex-col p-[clamp(24px,3vw,36px)]"
            >
              <ul className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <li key={tag} className="k-chip">
                    <span aria-hidden="true" className="size-[5px] rounded-[1.5px] bg-accent" />
                    {tag}
                  </li>
                ))}
              </ul>
              <h2 className="mt-6 text-[clamp(22px,2.2vw,28px)] leading-[1.15] font-semibold tracking-[-0.03em] text-balance">
                {post.title}
              </h2>
              <p className="mt-3 flex-1 text-[15px] leading-[1.6] text-pretty text-muted">{post.description}</p>
              <div className="mt-7 flex items-center justify-between gap-4 border-t border-line/8 pt-4 text-[13px] text-subtle">
                <span className="flex items-center gap-2.5">
                  <time dateTime={post.date}>{dateFmt(post.date)}</time>
                  <span aria-hidden="true" className="size-1 rounded-full bg-line/20" />
                  <span>{post.readingTime} read</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent-ink transition-colors duration-[180ms] ease-[ease] group-hover:text-fg">
                  Read
                  <Icon name="arrow-right" className="size-[14px]" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
