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
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px] text-muted">
          <span>{post.tags.join(" · ")}</span>
          <span aria-hidden="true">·</span>
          <span className="flex items-center gap-2.5">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
            </time>
            <span aria-hidden="true">·</span>
            <span>{post.readingTime} read</span>
          </span>
        </div>
      </PageHero>

      <article className="k-wrap pb-[clamp(120px,18vw,240px)]">
        <div data-reveal="0" className="k-prose max-w-[720px]" dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>

      <Contact cta={t.chrome.cta} title={t.home.contact.title} text={t.home.contact.text} />
    </SiteShell>
  );
}
