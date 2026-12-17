import { BlogPost } from "../../../components/Blog";
import { getPublishedPosts, siteUrl } from "../../../lib/storefront-server";

export const dynamic = "force-dynamic";

async function findPost(slug) {
  const posts = await getPublishedPosts();
  return (posts ?? []).find((post) => String(post.slug) === String(slug)) ?? null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await findPost(slug);

  if (!post) {
    return { title: "Article not found", robots: { index: false, follow: true } };
  }

  return {
    title: post.title,
    description: post.excerpt || post.title,
    alternates: { canonical: `/blog/${encodeURIComponent(post.slug)}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt || post.title,
      url: `${siteUrl}/blog/${encodeURIComponent(post.slug)}`,
      images: post.cover ? [post.cover] : undefined,
    },
  };
}

export default function BlogPostPage() {
  return <BlogPost />;
}
