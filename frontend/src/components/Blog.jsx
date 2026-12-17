"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { apiFetch } from "../lib/storefront";
import { getAdminToken } from "../lib/admin";
import PageShell from "./PageShell";
import ArticleContent from "./ArticleContent";

const dateLabel = (post) => {
  const date = post.publishedAt || post.createdAt;
  return date && !Number.isNaN(Date.parse(date))
    ? new Date(date).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";
};

export function BlogIndex() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    apiFetch("/blog")
      .then((data) => setPosts(Array.isArray(data) ? data : []))
      .catch(() => setFailed(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageShell>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
        SofaShop journal
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
        Stories for a more comfortable home
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-ink/60">
        Furniture care, room ideas and inspiration from the SofaShop team.
      </p>

      {loading ? (
        <p className="py-16 text-center text-sm text-ink/50">Loading articles…</p>
      ) : failed ? (
        <p className="py-16 text-center text-sm text-ink/50">
          Articles are temporarily unavailable. Please try again later.
        </p>
      ) : posts.length ? (
        <div className="mt-8 grid gap-grid sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${encodeURIComponent(post.slug)}`}
              className="group overflow-hidden rounded-2xl border border-ink/10 bg-white transition hover:border-brand-500 hover:shadow-card"
            >
              {post.cover ? (
                <img
                  src={post.cover}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full bg-sand-100 object-cover transition group-hover:scale-[1.02]"
                />
              ) : (
                <div className="aspect-[16/10] bg-sand-100" />
              )}
              <div className="p-4">
                <p className="text-[11px] uppercase tracking-wide text-ink/40">
                  {[dateLabel(post), post.author, post.category].filter(Boolean).join(" · ")}
                </p>
                <h2 className="mt-2 font-display text-lg font-semibold text-ink group-hover:text-brand-600">
                  {post.title}
                </h2>
                {post.excerpt ? (
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-ink/60">
                    {post.excerpt}
                  </p>
                ) : null}
                <span className="mt-4 inline-block text-xs font-semibold text-brand-600">
                  Read article →
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-ink/15 px-4 py-16 text-center">
          <p className="text-sm font-semibold text-ink">No articles published yet</p>
          <p className="mt-1 text-xs text-ink/55">
            Please check back soon for stories and ideas from SofaShop.
          </p>
        </div>
      )}
    </PageShell>
  );
}

export function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(undefined);

  useEffect(() => {
    // The admin token lets the panel preview a draft before it is published.
    apiFetch(`/blog/${encodeURIComponent(slug)}`, { token: getAdminToken() })
      .then((data) => setPost(data))
      .catch(() => setPost(null));
  }, [slug]);

  return (
    <PageShell>
      <div className="reading-column">
        <nav className="mb-6 flex items-center gap-2 text-xs text-ink/50">
          <Link href="/" className="transition hover:text-brand-600">
            Home
          </Link>
          <span>/</span>
          <Link href="/blog" className="transition hover:text-brand-600">
            Blog
          </Link>
        </nav>

        {post === undefined ? (
          <p className="py-16 text-center text-sm text-ink/50">Loading article…</p>
        ) : !post ? (
          <div className="py-16 text-center">
            <p className="text-sm text-ink/55">This article is not available.</p>
            <Link href="/blog" className="btn-primary mt-4 h-11 px-5 text-xs">
              Back to the blog
            </Link>
          </div>
        ) : (
          <article>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
              {post.title}
            </h1>
            <p className="mt-2 text-[11px] uppercase tracking-wide text-ink/40">
              {[dateLabel(post), post.author, post.category].filter(Boolean).join(" · ")}
            </p>

            {post.cover ? (
              <img
                src={post.cover}
                alt={post.title}
                loading="eager"
                decoding="async"
                className="mt-8 max-h-[520px] w-full rounded-2xl bg-sand-100 object-cover"
              />
            ) : null}

            {post.excerpt ? (
              <p className="mt-6 text-lg leading-relaxed text-ink/70">{post.excerpt}</p>
            ) : null}

            <div className="mt-6">
              <ArticleContent content={post.content} />
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/blog" className="btn-ghost h-11 px-5 text-xs">
                All articles
              </Link>
              <Link href="/#bestsellers" className="btn-primary h-11 px-5 text-xs">
                Shop the collection
              </Link>
            </div>
          </article>
        )}
      </div>
    </PageShell>
  );
}
