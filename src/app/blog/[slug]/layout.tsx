import type { Metadata } from "next";
import { getPost } from "@/lib/blog";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return { title: "Post Not Found | Kodo" };
  }

  return {
    title: `${post.title} | Kodo`,
    description: post.description,
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
