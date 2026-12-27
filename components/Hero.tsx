"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";

const consoleLines = [
  '<span class="p">$</span> careerbot run --sources 37',
  '<span class="dim">agents</span> scanning jobs <span class="g">✓</span>',
  '<span class="dim">matcher</span> fit score <span class="y">87 / 100</span>',
  '<span class="dim">human</span> approve? <span class="g">yes ✓</span>',
  '<span class="dim">agent</span> applying + proof saved',
  '<span class="p">$</span> fraud-model serve --api',
  '<span class="dim">xgboost</span> AUC ROC <span class="y">99.2%</span> <span class="g">✓ live</span>',
];

export default function Hero() {
  const consoleRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = consoleRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.innerHTML = consoleLines.join("<br>");
      return;
    }
    let li = 0;
    let timer: ReturnType<typeof setTimeout>;
    const next = () => {
      if (li >= consoleLines.length) {
        el.innerHTML = consoleLines.join("<br>") + '<br><span class="caret"></span>';
        timer = setTimeout(() => { li = 0; el.innerHTML = ""; next(); }, 5200);
        return;
      }
      el.innerHTML = consoleLines.slice(0, li + 1).join("<br>") + '<br><span class="caret"></span>';
      li++;
      timer = setTimeout(next, li === 1 ? 500 : 760);
    };
    next();
    return () => clearTimeout(timer);
  }, []);
  return (
    <>
<header className="hero" id="top">
  <div className="wrap hero-stage">
    <div className="hero-top">
      <div className="corner tl mono">Muhammad Abdul Moiz<br /><span>Software Engineer</span></div>
      <div className="corner tr mono">AI agents and LLM systems<br /><span>Web apps and automation</span></div>
    </div>
    <div className="hero-main">
      <div className="hero-copy">
        <div className="status"><span className="dot"></span>Open to work</div>
        <h1 className="hero-role">Software Engineer. AI agents &amp; LLM systems <span className="serif">meet</span> web apps &amp; automation</h1>
        <p className="hero-sub">IT student focused on <b>AI agents and products powered by LLMs</b>. I design the full system from agent logic and APIs to the database and web interface. Then I ship projects that run end to end.</p>
        <div className="hero-actions">
          <Link className="btn solid" href="/#work">See the work <span className="arrg" aria-hidden="true">&#8595;</span></Link>
          <Link className="btn ghost" href="/#contact">Let&rsquo;s talk</Link>
          <a className="btn ghost" href="https://github.com/Muhammad-Abdul-Moiz" target="_blank" rel="noopener">GitHub <span className="arrg" aria-hidden="true">&#8599;</span></a>
        </div>
      </div>
      <div className="visual" aria-label="A look at how my agent pipeline runs">
        <span className="sticker st1">multi agent ✦</span>
        <span className="sticker st2">RAG, with sources</span>
        <span className="sticker st3">human approves ✓</span>
        <div className="console">
          <div className="console-bar">
            <i style={{ background: "#ff5f57" }}></i><i style={{ background: "#febc2e" }}></i><i style={{ background: "#28c840" }}></i>
            <span className="t mono">moiz · agent console</span>
          </div>
          <div className="console-body" aria-hidden="true" ref={consoleRef} />
        </div>
      </div>
    </div>
    <div className="mega" aria-hidden="true">MOIZ<span className="stop">.</span></div>
    <div className="hero-meta">
      <span><b>Python, TypeScript and SQL</b></span>
      <span>Studying BS IT at MNSUAM</span>
      <span className="scrollcue mono">Scroll <span className="arrg" aria-hidden="true">&#8601;</span></span>
    </div>
  </div>
</header>

<div className="showreel" aria-label="CareerBot at a glance">
  <div className="reel-panel">
    <div className="reel-corner mono">CareerBot: the flagship build</div>
    <div className="reel-corner r mono">37 sources · 1 approval</div>
    <div className="reel-big">Agents search.<br /><span>You decide.</span></div>
    <div className="reel-sub">CareerBot brings together a CV parser agent, 37 public job sources from the last 24 hours synced in parallel and an AI matcher scoring every job from 0 to 100. A human approves before anything is applied to.</div>
    <Link className="reel-cta" href="/#work">See it in the work <span className="arrg" aria-hidden="true">&#8595;</span></Link>
  </div>
</div>

<div className="marquee" aria-hidden="true">
  <div className="marquee-track">{[0,1,2,3].map((n) => (<span key={n} style={{ display: "contents" }}>{["AI agents","LLM systems","RAG pipelines","Web apps","Automation","APIs"].map((word) => (<span key={word}>{word} <i>✦</i></span>))}</span>))}</div>
</div>

    </>
  );
}
