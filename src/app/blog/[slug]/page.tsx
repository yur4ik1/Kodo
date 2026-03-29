"use client";

import { useCallback } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { notFound } from "next/navigation";
import gsap from "gsap";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import ContactModal from "@/components/ContactModal";
import MagneticButton from "@/components/MagneticButton";
import { useReveal } from "@/hooks/useReveal";
import { trackEvent } from "@/lib/analytics";
import { getPost } from "@/lib/blog";

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = getPost(slug);

  const onRevealArticle = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelectorAll(".article-meta, .article-title, .article-content"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: "power3.out" }
    );
  }, []);

  const onRevealCta = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }
    );
  }, []);

  const articleRef = useReveal(onRevealArticle, 0.08);
  const ctaRef = useReveal(onRevealCta, 0.12);

  if (!post) {
    notFound();
  }

  return (
    <>
      <CustomCursor />
      <ContactModal />
      <SmoothScroll>
        <Header />
        <main>
          <article
            ref={articleRef}
            className="pt-32 pb-16 md:pt-40 md:pb-20"
          >
            <div className="mx-auto max-w-3xl px-6">
              <Link
                href="/blog"
                className="article-meta inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors mb-8"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 12H5m0 0l7 7m-7-7l7-7"
                  />
                </svg>
                Back to blog
              </Link>

              <h1 className="article-title text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] mb-6 text-balance">
                {post.title}
              </h1>

              <div className="article-meta flex flex-wrap items-center gap-3 mb-10">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold"
                  >
                    {tag}
                  </span>
                ))}
                <span className="w-1 h-1 rounded-full bg-border" />
                <time
                  dateTime={post.date}
                  className="text-sm text-muted"
                >
                  {new Date(post.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>
                <span className="w-1 h-1 rounded-full bg-border" />
                <span className="text-sm text-muted">
                  {post.readingTime} read
                </span>
              </div>

              <div
                className="article-content [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:mt-10 [&_h2]:mb-4 [&_p]:text-muted [&_p]:leading-relaxed [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ul]:space-y-1 [&_li]:text-muted [&_li]:leading-relaxed [&_strong]:text-foreground [&_strong]:font-semibold"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>
          </article>

          <section ref={ctaRef} className="pb-24 md:pb-32">
            <div className="mx-auto max-w-3xl px-6">
              <div className="bg-foreground rounded-2xl p-8 md:p-12 text-center">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-3">
                  Have a project in mind?
                </h2>
                <p className="text-white/60 mb-8 max-w-md mx-auto">
                  Tell us about your idea — we&apos;ll get back to you with a
                  clear plan and timeline within 24 hours.
                </p>
                <MagneticButton strength={0.25}>
                  <button
                    onClick={() => {
                      trackEvent("click_start_project", {
                        section: "blog_article_cta",
                      });
                      window.dispatchEvent(
                        new CustomEvent("openContactModal", {
                          detail: { mode: "project" },
                        })
                      );
                    }}
                    className="inline-flex items-center gap-2 h-12 px-8 text-sm font-semibold rounded-full bg-white text-foreground hover:bg-white/90 transition-all active:scale-[0.97] cursor-pointer"
                  >
                    Start a project
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 12h14m0 0l-7-7m7 7l-7 7"
                      />
                    </svg>
                  </button>
                </MagneticButton>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
