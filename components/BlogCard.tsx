import Link from "next/link";
import type { Post } from "@/lib/data";

const pad = (n: number) => (n < 10 ? "0" : "") + n;

export default function BlogCard({ post, index }: { post: Post; index: number }) {
  return (
    <Link
      className="bcard"
      href={"/blog/" + post.slug}
      aria-label={"Read: " + post.title.replace(/&rsquo;/g, "'")}
    >
      <span className="band" style={{ background: post.color }}>
        <span className="bk">
          <span className="bno">{pad(index + 1)} · </span>
          {post.category}
        </span>
        <span className="bw">{post.word}</span>
      </span>
      <span className="bbody">
        <h3 dangerouslySetInnerHTML={{ __html: post.title }} />
        <p dangerouslySetInnerHTML={{ __html: post.excerpt }} />
        <span className="bread">
          <span>Read the note</span>
          <span className="arr" aria-hidden="true">
            <span className="arrg">&#8599;</span>
          </span>
        </span>
      </span>
    </Link>
  );
}
