import Link from "next/link";

export default function About() {
  return (
    <>
<section id="about">
  <div className="wrap">
    <div className="sec-head rv">
      <h2>About <span className="serif">me</span></h2>
      <span className="idx">01 · the short version</span>
    </div>
    <p className="about-statement rv">I&rsquo;m an IT student focused on AI agents and products powered by LLMs at <span className="serif">MNS University of Agriculture, Multan</span>. <span className="dim">I design the full system across agent logic, APIs, the database and the web interface.</span> I ship projects that run end to end: CareerBot, a RAG research assistant, a fraud detection model and websites delivered for real clients.</p>
    <div className="stats rv">
      <div className="stat"><div className="n">85<small>%</small></div><div className="l">answer relevance in the RAG research assistant with sources shown for every answer</div></div>
      <div className="stat"><div className="n">37</div><div className="l">public job sources feeding the CareerBot agent pipeline</div></div>
      <div className="stat"><div className="n">99.2<small>%</small></div><div className="l">AUC ROC on credit card fraud detection, served over an API</div></div>
      <div className="stat"><div className="n">$73.94<small>K</small></div><div className="l">monthly revenue in the customer churn analysis</div></div>
    </div>
    <div className="skills rv">
      <div className="skills-head"><h3>Technical skills</h3><span className="idx">straight from the CV</span></div>
      <div className="skill-row"><span className="sk">AI &amp; Agents</span><span className="sv">LangChain · OpenAI API · Gemini API · Ollama · RAG pipelines · Chroma DB · tool orchestration across multiple agents</span></div>
      <div className="skill-row"><span className="sk">Web Development</span><span className="sv">React.js · JavaScript · TypeScript · Next.js · HTML5 · CSS3 · WordPress · REST APIs · Flask · FastAPI</span></div>
      <div className="skill-row"><span className="sk">Programming, Data &amp; Databases</span><span className="sv">Python · C · C++ · Java · Pandas · NumPy · Scikit learn · XGBoost · MySQL · SQLite · DuckDB · SQL · database triggers</span></div>
      <div className="skill-row"><span className="sk">Tools</span><span className="sv">Git · GitHub · Docker · OOP · MVC · SDLC</span></div>
    </div>
  </div>
</section>

<section id="what" style={{ paddingTop: 0 }}>
  <div className="wrap">
    <div className="sec-head rv">
      <h2>What <span className="serif">I do</span></h2>
      <span className="idx">02 · four things, done properly</span>
    </div>
    <div className="cards">
      <article className="card c1 rv">
        <div className="top"><span className="num">1</span><span className="tag">Agents that ask first</span></div>
        <div className="spacer"></div>
        <h3>AI agents &amp; RAG</h3>
        <p>Products powered by LLMs and systems with multiple agents that plan, retrieve and act. A human approves every decision that matters and sources are shown instead of confident guesses.</p>
        <div className="stack">LANGCHAIN · OPENAI / GEMINI API · OLLAMA · RAG · CHROMA DB</div>
      </article>
      <article className="card c2 rv">
        <div className="top"><span className="num">2</span><span className="tag">Models on real data</span></div>
        <div className="spacer"></div>
        <h3>Machine learning</h3>
        <p>Classification and analysis evaluated the way the problem demands. Imbalanced data is handled honestly and results stay useful for a business, from churn correlation to fraud ranking.</p>
        <div className="stack">XGBOOST · SCIKIT LEARN · PANDAS · NUMPY</div>
      </article>
      <article className="card c3 rv">
        <div className="top"><span className="num">3</span><span className="tag">Sites people actually use</span></div>
        <div className="spacer"></div>
        <h3>Web apps</h3>
        <p>Websites delivered for real clients: a recruitment agency, a consulting firm, business services, a technology company and an online shop. I also build full stack apps of my own.</p>
        <div className="stack">REACT.JS · NEXT.JS · TYPESCRIPT · WORDPRESS · REST APIS</div>
      </article>
      <article className="card c4 rv">
        <div className="top"><span className="num">4</span><span className="tag">Rules where they belong</span></div>
        <div className="spacer"></div>
        <h3>Data &amp; APIs</h3>
        <p>Flask and FastAPI services over MySQL, SQLite and DuckDB. Triggers, constraints and endpoints keep data correct even when the UI can&rsquo;t be trusted.</p>
        <div className="stack">FLASK · FASTAPI · MYSQL · SQLITE · DUCKDB · DOCKER</div>
      </article>
    </div>
  </div>
</section>

    </>
  );
}
