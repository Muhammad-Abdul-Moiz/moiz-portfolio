import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <section className="blog-hero">
        <div className="wrap">
          <h1>
            Page <span className="serif">not found</span>
          </h1>
          <p className="blog-lede">That page does not exist here.</p>
          <div className="hero-actions">
            <Link className="btn solid" href="/">
              Back home
            </Link>
            <Link className="btn ghost" href="/blog">
              Open the blog
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
