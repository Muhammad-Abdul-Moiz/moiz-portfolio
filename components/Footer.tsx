"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Footer() {
  const [copyLabel, setCopyLabel] = useState("Copy address");
  const [copyNote, setCopyNote] = useState("");
  const [clock, setClock] = useState("00:00:00");
  const [year, setYear] = useState(2026);
  useEffect(() => {
    const tick = () => {
      try {
        setClock(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Karachi", hour12: false }));
      } catch {}
    };
    tick();
    setYear(new Date().getFullYear());
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  async function copyEmail() {
    const email = "abdulmoiz8675@gmail.com";
    let ok = false;
    try {
      await navigator.clipboard.writeText(email);
      ok = true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { ok = document.execCommand("copy"); } catch {}
      document.body.removeChild(ta);
    }
    setCopyNote(ok ? "Copied: " + email : "Copy didn't work here. The address is " + email);
    setCopyLabel(ok ? "Copied ✓" : "Copy address");
    setTimeout(() => setCopyLabel("Copy address"), 2600);
  }
  return (
<footer id="contact">
  <div className="wrap foot">
    <div className="open"><span className="dot"></span>Open to work</div>
    <h2>Let&rsquo;s build<br />something <span className="serif">real.</span></h2>
    <p className="foot-sub">Email is the best way to reach me about jobs and projects you think fit. I read every message and reply to the ones that fit.</p>
    <div className="contact-grid">
      <div className="ccard primary">
        <span className="ck">Email · fastest</span>
        <a className="cv" href="mailto:abdulmoiz8675@gmail.com">abdulmoiz8675@gmail.com</a>
        <span className="cd">Tap to write or copy the address into whichever app you prefer.</span>
        <div className="cact">
          <a className="cbtn solidw" href="mailto:abdulmoiz8675@gmail.com">Write an email <span className="arrg" aria-hidden="true">&#8594;</span></a>
          <button className="cbtn" type="button" onClick={copyEmail}>{copyLabel}</button>
        </div>
      </div>
      <a className="ccard" href="https://github.com/Muhammad-Abdul-Moiz" target="_blank" rel="noopener">
        <span className="ck">Code</span>
        <span className="cv">GitHub <span className="arrg" aria-hidden="true">&#8599;</span></span>
        <span className="cd">@Muhammad-Abdul-Moiz. Every project on this page is there in the open.</span>
      </a>
      <a className="ccard" href="https://www.linkedin.com/in/muhammad-abdul-mooiz" target="_blank" rel="noopener">
        <span className="ck">Profile</span>
        <span className="cv">LinkedIn <span className="arrg" aria-hidden="true">&#8599;</span></span>
        <span className="cd">Muhammad Abdul Moiz, with background, certifications and updates.</span>
      </a>
    </div>
    <p className="copy-note" aria-live="polite">{copyNote}</p>
    <div className="foot-wordmark" aria-hidden="true">Moiz<i>.</i></div>
    <div className="foot-bar">
      <span>© <span>{year}</span> Muhammad Abdul Moiz</span>
      <span><span className="mono clockText">{clock}</span> PKT</span>
      <Link href="/blog">Blog</Link>
      <Link href="/">Back to top <span className="arrg" aria-hidden="true">&#8593;</span></Link>
    </div>
  </div>
</footer>
  );
}
