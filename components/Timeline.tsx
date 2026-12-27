import { certifications, timelineGroups } from "@/lib/data";

export default function Timeline() {
  return (
    <section id="timeline">
      <div className="wrap">
        <div className="sec-head rv">
          <h2>The <span className="serif">timeline</span></h2>
          <span className="idx">04 · how I got here</span>
        </div>
        <div className="tl-grid">
<div className="motif rv">
        <div className="stage">
          <svg viewBox="0 0 200 200" role="img" aria-label="A small robot companion with stickers">
            <line x1="100" y1="18" x2="100" y2="44" stroke="#141511" strokeWidth="5" strokeLinecap="round"/>
            <circle cx="100" cy="14" r="9" fill="#ff4d00" stroke="#141511" strokeWidth="4"/>
            <rect x="38" y="44" width="124" height="104" rx="26" fill="#f3f3ef" stroke="#141511" strokeWidth="5"/>
            <rect x="22" y="82" width="16" height="34" rx="8" fill="#ffc53d" stroke="#141511" strokeWidth="4"/>
            <rect x="162" y="82" width="16" height="34" rx="8" fill="#ffc53d" stroke="#141511" strokeWidth="4"/>
            <g className="eye"><circle cx="76" cy="90" r="13" fill="#fff" stroke="#141511" strokeWidth="4"/><circle className="pupil" cx="76" cy="90" r="6" fill="#141511"/></g>
            <g className="eye"><circle cx="124" cy="90" r="13" fill="#fff" stroke="#141511" strokeWidth="4"/><circle className="pupil" cx="124" cy="90" r="6" fill="#141511"/></g>
            <path d="M82 122 Q100 136 118 122" fill="none" stroke="#141511" strokeWidth="5" strokeLinecap="round"/>
            <circle cx="56" cy="116" r="8" fill="#ffb59e"/>
            <circle cx="144" cy="116" r="8" fill="#ffb59e"/>
            <g transform="rotate(-10 148 56)"><rect x="128" y="44" width="42" height="24" rx="12" fill="#7ee2c0" stroke="#141511" strokeWidth="3.5"/><text x="149" y="61" textAnchor="middle" fontFamily="Archivo,sans-serif" fontWeight="800" fontSize="12" fill="#141511">RAG</text></g>
            <path d="M70 162 h60" stroke="#141511" strokeWidth="5" strokeLinecap="round"/>
            <circle cx="100" cy="178" r="7" fill="#0e7c74" stroke="#141511" strokeWidth="3.5"/>
          </svg>
          <div className="motif-name" aria-hidden="true">Moiz</div>
        </div>
        <p className="motif-intro">I build, learn and ship.<span>The robot supervises while the record grows.</span></p>
      </div>
                <div className="tl-groups">
            {timelineGroups.map((group) => (
              <section className="tl-group" aria-labelledby={group.id} key={group.id}>
                <div className="tl-group-head rv">
                  <h3 id={group.id}>{group.title}</h3>
                  {group.note ? <span className="g-note">{group.note}</span> : null}
                  <span className="g-no">{group.number}</span>
                </div>
                <ol className="tl">
                  {group.items.map((item) => (
                    <li className="rv" key={item.title}>
                      <span className="node"></span>
                      <div className="when">{item.when}</div>
                      <h4 dangerouslySetInnerHTML={{ __html: item.title }} />
                      <div className="where">{item.where}</div>
                      {item.bodyHtml ? <p dangerouslySetInnerHTML={{ __html: item.bodyHtml }} /> : null}
                      {item.clientSites ? (
                        <div className="client-sites">
                          {item.clientSites.map((site) => site.href ? (
                            <a key={site.label} href={site.href} target="_blank" rel="noopener">{site.label} <span className="arrg" aria-hidden="true">&#8599;</span></a>
                          ) : (
                            <span key={site.label}>{site.label}</span>
                          ))}
                        </div>
                      ) : null}
                    </li>
                  ))}
                </ol>
              </section>
            ))}
            <section className="tl-group" aria-labelledby="tl-certifications">
              <div className="tl-group-head rv">
                <h3 id="tl-certifications">Certifications</h3>
                <span className="g-note">Learning beyond the syllabus</span>
                <span className="g-no">03</span>
              </div>
              <ul className="cert-list rv">
                {certifications.map((cert) => (
                  <li key={cert.issuer + cert.name}><span className="cert-issuer">{cert.issuer}</span><span className="cert-name">{cert.name}</span></li>
                ))}
              </ul>
            </section>
            <div className="tl-open rv">
              <span className="node"></span>
              <div className="when">NOW</div>
              <h3>Open to work</h3>
              <div className="where">Jobs and projects in AI agents, LLM systems and web development.</div>
              <p>I want to join a team where I can <b>ship real software</b>, learn from strong code reviews and earn my place. Right now I am taking CareerBot further and going deeper into LLMs.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
