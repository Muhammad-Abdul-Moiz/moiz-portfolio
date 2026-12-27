"use client";

import { useMemo, useRef, useState } from "react";
import BlogCard from "@/components/BlogCard";
import { posts, trendingTopics } from "@/lib/data";

function norm(value: string) {
  return String(value || "")
    .toLowerCase()
    .replace(/&[a-z]+;/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const haystacks = posts.map(
  (post) =>
    " " +
    norm(
      post.title +
        " " +
        post.category +
        " " +
        post.excerpt +
        " " +
        post.lede +
        " " +
        post.bodyHtml.replace(/<[^>]+>/g, " ")
    ) +
    " "
);

function matches(query: string, index: number) {
  const tokens = norm(query)
    .split(" ")
    .filter((token) => token.length > 0);
  if (!tokens.length) return true;
  return tokens.every((token) => haystacks[index].indexOf(" " + token) > -1);
}

export default function BlogSearch() {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [topicLabel, setTopicLabel] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const visible = useMemo(
    () => posts.map((post, index) => ({ post, index, show: matches(query, index) })),
    [query]
  );
  const count = visible.filter((item) => item.show).length;

  let status: string;
  if (!norm(query)) {
    status = "Showing all " + posts.length + " project notes.";
  } else if (topicLabel && count > 0) {
    status =
      "Showing the closest " +
      (count === 1 ? "note" : "notes") +
      " for \u201C" +
      topicLabel +
      "\u201D. The full article is coming soon.";
  } else if (topicLabel) {
    status = "No matching note yet for \u201C" + topicLabel + "\u201D.";
  } else if (count > 0) {
    status = count + (count === 1 ? " note" : " notes") + " found for \u201C" + input.trim() + "\u201D.";
  } else {
    status = "No notes found for \u201C" + input.trim() + "\u201D.";
  }

  function clearSearch() {
    setInput("");
    setQuery("");
    setTopicLabel(null);
    inputRef.current?.focus();
  }

  return (
    <>
      <div className="blog-tools">
        <label className="blog-search-label" htmlFor="blogSearchInput">
          Search the blog
        </label>
        <form
          className="blog-search"
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            setTopicLabel(null);
            setQuery(input);
            const first = gridRef.current?.querySelector<HTMLElement>(".bcard:not([hidden])");
            first?.focus();
          }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7"></circle>
            <path d="M20 20l-3.8-3.8"></path>
          </svg>
          <input
            id="blogSearchInput"
            ref={inputRef}
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            placeholder="Try fraud, coffee or agents"
            aria-describedby="blogSearchHint blogStatus"
            value={input}
            onChange={(event) => {
              setInput(event.target.value);
              setQuery(event.target.value);
              setTopicLabel(null);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && input) {
                event.preventDefault();
                clearSearch();
              }
            }}
          />
          <button className="blog-clear" type="button" hidden={!input} onClick={clearSearch}>
            Clear
          </button>
        </form>
        <p className="blog-search-hint" id="blogSearchHint">
          Search by title, category or keyword. Press Enter to jump to the first match. Press Escape
          to clear.
        </p>
      </div>

      <div className="trending" aria-labelledby="trendingTitle">
        <div className="trending-head">
          <h2 id="trendingTitle">
            Trending <span className="serif">topics</span>
          </h2>
          <span className="idx">searched right now</span>
        </div>
        <p className="trending-intro">
          Topics people are searching for right now in finance, healthcare and technology. Tap one to
          search my notes. If I have not written it yet, you will see that plainly.
        </p>
        <div className="trending-groups">
          {trendingTopics.map((group) => (
            <div className="trending-group" key={group.group}>
              <h3>{group.group}</h3>
              <div className="topic-chips">
                {group.topics.map((topic) => (
                  <button
                    key={topic.label}
                    className="topic-chip"
                    type="button"
                    aria-pressed={topicLabel === topic.label}
                    onClick={() => {
                      setInput(topic.label);
                      setQuery(topic.query);
                      setTopicLabel(topic.label);
                      const reduceMotion = window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                      ).matches;
                      resultsRef.current?.scrollIntoView({
                        behavior: reduceMotion ? "auto" : "smooth",
                        block: "start",
                      });
                    }}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="blog-results" ref={resultsRef}>
        <div className="blog-results-head">
          <h2>
            Project <span className="serif">notes</span>
          </h2>
          <p className="blog-status" id="blogStatus" role="status" aria-live="polite">
            {status}
          </p>
        </div>
        <div className="blog-grid" ref={gridRef}>
          {visible.map(({ post, index, show }) =>
            show ? <BlogCard key={post.slug} post={post} index={index} /> : null
          )}
        </div>
        <div className="no-results" hidden={count > 0}>
          <h3>No notes match that search yet.</h3>
          <p>
            {topicLabel
              ? "Article coming soon: " + topicLabel + "."
              : "Try a shorter word or clear the search to see every note."}
          </p>
          <button type="button" onClick={clearSearch}>
            Clear search
          </button>
        </div>
      </div>
    </>
  );
}
