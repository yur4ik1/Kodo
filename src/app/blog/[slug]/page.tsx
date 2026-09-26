import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";
import { getDict } from "@/i18n";
import { getPost } from "@/lib/blog";

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const t = getDict("en");

  return (
    <SiteShell locale="en" chrome={t.chrome}>
      <PageHero
        crumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
        crumbHome={{ label: t.chrome.breadcrumbs.home, href: "/" }}
        crumbLabel={t.chrome.breadcrumbs.label}
        title={post.title}
        size="md"
        horizon={false}
      >
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
          <ul className="flex flex-wrap justify-center gap-1.5">
            {post.tags.map((tag) => (
              <li key={tag} className="k-chip">
                <span aria-hidden="true" className="size-[5px] rounded-[1.5px] bg-ember" />
                {tag}
              </li>
            ))}
          </ul>
          <span className="flex items-center gap-2.5 text-[13px] text-subtle">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
            </time>
            <span aria-hidden="true" className="size-1 rounded-full bg-haze/20" />
            <span>{post.readingTime} read</span>
          </span>
        </div>
      </PageHero>

      <article className="mx-auto max-w-[760px] px-[clamp(16px,4vw,40px)] pt-[clamp(64px,8vw,104px)] pb-[clamp(96px,12vw,160px)]">
        <div data-reveal="0" className="k-prose" dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>

      <Contact
        t={t.home.contact}
        eyebrow="Get started"
        title="Have a project in mind?"
        lead="Tell us about your idea - we'll get back to you with a clear plan and timeline within 24 hours."
        section="blog_article_cta"
      />
    </SiteShell>
  );
}
