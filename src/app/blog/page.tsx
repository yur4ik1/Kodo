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
        className="k-wrap pb-[clamp(120px,18vw,240px)]"
      >
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-x-[clamp(40px,5vw,72px)] gap-y-[clamp(56px,6vw,88px)]">
          {posts.map((post, i) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              data-reveal={i % 2}
              className="group flex flex-col border-t border-line pt-6"
            >
              <p className="text-[14px] text-muted">{post.tags.join(" · ")}</p>
              <h2 className="mt-4 text-[clamp(26px,2.6vw,36px)] leading-[1.1] font-medium tracking-[-0.03em] text-balance">
                {post.title}
              </h2>
              <p className="mt-4 flex-1 text-[16px] leading-[1.6] text-pretty text-muted">{post.description}</p>
              <div className="mt-7 flex items-center justify-between gap-4 text-[14px] text-muted">
                <span className="flex items-center gap-2.5">
                  <time dateTime={post.date}>{dateFmt(post.date)}</time>
                  <span aria-hidden="true" className="size-1 rounded-full bg-line/20" />
                  <span>{post.readingTime} read</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[15px] font-medium text-fg transition-colors duration-[180ms] ease-[ease] group-hover:text-accent">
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
