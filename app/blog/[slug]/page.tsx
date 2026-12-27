import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogCard from "@/components/BlogCard";
import { posts } from "@/lib/data";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) return { title: "Blog · Muhammad Abdul Moiz" };
  return {
    title: post.title.replace(/&rsquo;/g, "'") + " · Muhammad Abdul Moiz",
    description: post.excerpt.replace(/&[a-z]+;/g, "'"),
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();
  const more = posts.filter((item) => item.slug !== post.slug);

  return (
    <main>
      <article className="wrap post-wrap">
        <div className="page-nav">
          <Link className="backlink" href="/blog">
            <span className="arrg" aria-hidden="true">
              &#8592;
            </span>{" "}
            All notes
          </Link>
          <Link className="backlink" href="/">
            Back home
          </Link>
          <span className="page-label">Blog writing page</span>
        </div>
        <div className="post-kicker">{post.category} · Project note</div>
        <h1 tabIndex={-1} dangerouslySetInnerHTML={{ __html: post.title }} />
        <p className="post-lede">{post.lede}</p>
        <div className="post-band" style={{ background: post.color }}>
          <span className="bw">{post.word}</span>
          <span className="bk">{post.category}</span>
        </div>
        <div className="post-body" dangerouslySetInnerHTML={{ __html: post.bodyHtml }} />
        <div className="post-foot">
          <Link className="backlink" href="/blog">
            <span className="arrg" aria-hidden="true">
              &#8592;
            </span>{" "}
            All notes
          </Link>
          <Link className="backlink" href="/">
            Back home
          </Link>
          <Link className="btn solid" href="/#contact">
            Let&rsquo;s talk
          </Link>
          <a
            className="btn ghost"
            href="https://github.com/Muhammad-Abdul-Moiz"
            target="_blank"
            rel="noopener"
          >
            See the code on GitHub{" "}
            <span className="arrg" aria-hidden="true">
              &#8599;
            </span>
          </a>
        </div>
      </article>
      <section className="more-notes">
        <div className="wrap">
          <div className="sec-head">
            <h2>
              More <span className="serif">notes</span>
            </h2>
            <span className="idx">keep reading</span>
          </div>
          <div className="blog-grid">
            {more.map((item, index) => (
              <BlogCard key={item.slug} post={item} index={index} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
