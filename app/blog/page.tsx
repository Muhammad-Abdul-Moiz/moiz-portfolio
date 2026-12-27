import type { Metadata } from "next";
import Link from "next/link";
import BlogSearch from "@/components/BlogSearch";

export const metadata: Metadata = {
  title: "Blog · Muhammad Abdul Moiz",
  description:
    "Project notes from Muhammad Abdul Moiz on AI agents, LLM systems, web apps and machine learning.",
};

export default function BlogPage() {
  return (
    <main>
      <section className="blog-hero">
        <div className="wrap">
          <div className="page-nav">
            <Link className="backlink" href="/">
              <span className="arrg" aria-hidden="true">
                &#8592;
              </span>{" "}
              Back home
            </Link>
            <span className="page-label">Blog page · 03 project notes</span>
          </div>
          <h1 tabIndex={-1}>
            The <span className="serif">blog</span>
          </h1>
          <p className="blog-lede">
            Notes from my own projects: what I built, the decision that mattered most in each one and
            what I would check before trusting it. No filler, just the work.
          </p>
          <BlogSearch />
        </div>
      </section>
    </main>
  );
}
