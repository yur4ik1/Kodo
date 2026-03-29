import type { Metadata } from "next";
import { getPost, getAllPosts } from "@/lib/blog";

type Props = {
  params: Promise<{ slug: string }>;
  children: React.ReactNode;
};

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      url: `/blog/${post.slug}`,
      title: `${post.title} | Kodo`,
      description: post.description,
      publishedTime: post.date,
      authors: ["Kodo Agency"],
      tags: post.tags,
      images: [{ url: "/kodo-gradient-bg.png", width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Kodo`,
      description: post.description,
      images: ["/kodo-gradient-bg.png"],
    },
  };
}

export default async function Layout({ params, children }: Props) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) return <>{children}</>;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        author: { "@id": "https://kodo.build/#organization" },
        publisher: { "@id": "https://kodo.build/#organization" },
        url: `https://kodo.build/blog/${post.slug}`,
        keywords: post.tags.join(", "),
        image: "https://kodo.build/kodo-gradient-bg.png",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://kodo.build" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://kodo.build/blog" },
          { "@type": "ListItem", position: 3, name: post.title },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
