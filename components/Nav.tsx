"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();
  const onBlog = pathname.startsWith("/blog");
  return (
    <nav className="nav" aria-label="Main">
      <Link className="brand" href="/">
        Moiz<i>.</i>
      </Link>
      <Link className="link" href="/#about">
        About
      </Link>
      <Link className="link hideS" href="/#work">
        Work
      </Link>
      <Link className="link hideS" href="/#timeline">
        Timeline
      </Link>
      <Link
        className={onBlog ? "link on" : "link"}
        href="/blog"
        aria-current={onBlog ? "page" : undefined}
      >
        Blog
      </Link>
      <Link className="cta" href="/#contact">
        Let&rsquo;s talk
      </Link>
    </nav>
  );
}
