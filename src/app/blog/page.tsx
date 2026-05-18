"use client";

import { useCallback } from "react";
import Link from "next/link";
import gsap from "gsap";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import ContactModal from "@/components/ContactModal";
import { useReveal } from "@/hooks/useReveal";
import { getAllPosts } from "@/lib/blog";
import Breadcrumbs from "@/components/Breadcrumbs";

const posts = getAllPosts();

export default function BlogPage() {
  const onRevealHero = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelectorAll(".blog-badge, .blog-heading"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" }
    );
  }, []);

  const onRevealGrid = useCallback((el: HTMLElement) => {
    gsap.fromTo(
      el.querySelectorAll(".blog-card"),
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      }
    );
  }, []);

  const heroRef = useReveal(onRevealHero, 0.08);
  const gridRef = useReveal(onRevealGrid, 0.08);

  return (
    <>
      <CustomCursor />
      <ContactModal />
      <SmoothScroll>
        <Header />
        <main>
          <Breadcrumbs items={[{ label: "Blog" }]} />
          <section ref={heroRef} className="pt-6 pb-16 md:pt-8 md:pb-20">
            <div className="mx-auto max-w-7xl px-6">
              <p className="blog-badge inline-flex items-center gap-2 text-sm font-semibold text-accent uppercase tracking-wider mb-3">
                <span className="w-5 h-px bg-accent" />
                Blog
              </p>
              <h1 className="blog-heading text-3xl md:text-[2.75rem] font-bold tracking-tight leading-[1.1] max-w-2xl text-balance">
                Insights on web development, AI tools, and building for
                startups.
              </h1>
            </div>
          </section>

          <section ref={gridRef} className="pb-24 md:pb-32">
            <div className="mx-auto max-w-7xl px-6">
              <div className="grid md:grid-cols-2 gap-6">
                {posts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="blog-card bg-card border border-border/40 rounded-2xl p-6 md:p-8 hover:shadow-[0_20px_50px_-12px_rgba(28,25,23,0.1)] transition-shadow flex flex-col"
                  >
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-xl font-bold tracking-tight mb-2 text-balance">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed mb-6 flex-1">
                      {post.description}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-muted">
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </time>
                      <span className="w-1 h-1 rounded-full bg-border" />
                      <span>{post.readingTime} read</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
