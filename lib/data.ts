export type Project = {
  title: string; category: string; color: string; role: string; status: string;
  metricLabel: string; metricValue: string; link: string; outcome: string;
  stack: string; mockHtml: string; points: string[];
};
export type Post = {
  slug: string; category: string; color: string; word: string; title: string;
  excerpt: string; lede: string; bodyHtml: string;
};
export type TimelineItem = {
  when: string; title: string; where: string; bodyHtml: string | null;
  clientSites?: { label: string; href: string | null }[];
};
export type TimelineGroup = {
  id: string; title: string; number: string; note: string | null; items: TimelineItem[];
};

export const projects: Project[] = [
  {
    "title": "CareerBot",
    "category": "AI & ML",
    "color": "#2563eb",
    "role": "Personal project",
    "status": "Ongoing",
    "metricLabel": "Sources",
    "metricValue": "37 · last 24h",
    "link": "https://github.com/Muhammad-Abdul-Moiz",
    "outcome": "A job search and apply pipeline run by multiple agents. It does the tedious half of job hunting while a human stays in charge of every application.",
    "stack": "Python · Starlette · DuckDB · SQLite · Playwright",
    "mockHtml": "CV parser agent <span class=\"g\">✓ skills extracted</span><br>37 sources synced in parallel <span class=\"dim\">(24h)</span><br>matcher fit score <span class=\"y\">87 / 100</span><br>human approve? <span class=\"g\">yes</span> <span class=\"arrg\" aria-hidden=\"true\">&#8594;</span> form filled + proof saved",
    "points": [
      "A CV parser agent extracts skills, then 37 public job sources (last 24h) are synced and filtered in parallel",
      "AI matcher scores jobs from 0 to 100 with the Gemini API or local Ollama",
      "After human approval, in dry run or live mode, a Playwright agent fills Firefox forms automatically",
      "Logs and screenshot proofs saved for every application"
    ]
  },
  {
    "title": "Agentic AI Research Assistant",
    "category": "AI & ML",
    "color": "#7c3aed",
    "role": "Personal project",
    "status": "Working app",
    "metricLabel": "Result",
    "metricValue": "85% relevance",
    "link": "https://github.com/Muhammad-Abdul-Moiz",
    "outcome": "Agents that plan a research question, choose their tools, retrieve from a vector store and answer with their sources showing. No confident guesses.",
    "stack": "Flask · LangChain · OpenAI API · Chroma DB",
    "mockHtml": "agent plan <span class=\"arrg\" aria-hidden=\"true\">&#8594;</span> tool selection <span class=\"arrg\" aria-hidden=\"true\">&#8594;</span> read<br>Chroma DB RAG retrieval <span class=\"g\">✓</span><br>answer relevance <span class=\"y\">85%</span><br>sources cited <span class=\"g\">✓</span>",
    "points": [
      "A system of multiple agents with tool selection, built on Flask and LangChain",
      "Chroma DB RAG pipeline over the source documents",
      "85% answer relevance in evaluation",
      "OpenAI API for reasoning, sources shown with every answer"
    ]
  },
  {
    "title": "Codex Audit",
    "category": "Experiments",
    "color": "#12805c",
    "role": "Personal project",
    "status": "AI code risk review",
    "metricLabel": "Score",
    "metricValue": "0 to 100 risk",
    "link": "https://github.com/Muhammad-Abdul-Moiz/Codex-Audit",
    "outcome": "Paste a git diff and get a risk score from 0 to 100 with the reasons behind it. It is the review you wish happened before the incident, not after.",
    "stack": "Next.js · GPT 5.6 · Zod validated JSON",
    "mockHtml": "diff <span class=\"dim\">214 additions · 38 deletions · 9 files</span><br>risk score <span class=\"y\">72 / 100</span><br><span class=\"r\"><span class=\"arrg\">&#9650;</span> possible secret string</span><br><span class=\"r\"><span class=\"arrg\">&#9650;</span> tests deleted</span>",
    "points": [
      "Next.js dashboard that scores a git diff from 0 to 100 for risk",
      "Flags secrets and credentials before they ship",
      "Catches deleted tests and risky dependencies",
      "GPT 5.6 analysis returned as Zod validated JSON"
    ]
  },
  {
    "title": "Credit Card Fraud Detection",
    "category": "AI & ML",
    "color": "#e80f1c",
    "role": "Personal project",
    "status": "Model + API",
    "metricLabel": "Result",
    "metricValue": "99.2% AUC ROC",
    "link": "https://github.com/Muhammad-Abdul-Moiz",
    "outcome": "Fraud is rare, which is exactly what makes it hard. This model finds it anyway and serves its verdict over a REST API.",
    "stack": "Python · XGBoost · SMOTE · FastAPI",
    "mockHtml": "transactions <span class=\"dim\">heavily imbalanced</span><br>SMOTE resampling <span class=\"g\">✓</span><br>XGBoost AUC ROC <span class=\"y\">99.2%</span><br>FastAPI POST /predict <span class=\"g\">200</span>",
    "points": [
      "XGBoost and SMOTE pipeline on an imbalanced dataset",
      "99.2% AUC ROC on held out transactions",
      "Deployed as a FastAPI REST service",
      "Evaluated the way imbalanced problems demand, not on accuracy"
    ]
  },
  {
    "title": "Hotel Grand Horizon",
    "category": "Web",
    "color": "#d98c1e",
    "role": "Personal project",
    "status": "Management system",
    "metricLabel": "Triggers",
    "metricValue": "7 in the database",
    "link": "https://github.com/Muhammad-Abdul-Moiz/Hotel-Grand-Horizon",
    "outcome": "Booking, billing and housekeeping for a hotel, with the rules enforced where they belong: in the database itself, not scattered through the UI.",
    "stack": "Flask · MySQL · JavaScript",
    "mockHtml": "room 204 checkout <span class=\"arrg\" aria-hidden=\"true\">&#8594;</span> housekeeping<br>trigger <span class=\"g\">bill.generated ✓</span><br><span class=\"y\">7 triggers</span> billing · room status<br>booking <span class=\"g\">no double bookings</span>",
    "points": [
      "Booking, billing and housekeeping in one platform",
      "7 database triggers automating billing and room status",
      "Room status transitions that can never drift",
      "Flask backend with a JavaScript front end"
    ]
  },
  {
    "title": "GentleSwirl",
    "category": "Web",
    "color": "#0e7c74",
    "role": "Solo build",
    "status": "Live on the web",
    "metricLabel": "Promise",
    "metricValue": "Dial in in 3 cups",
    "link": "https://github.com/Muhammad-Abdul-Moiz",
    "outcome": "A coffee app for phone and web that helps you dial in a new bag in 3 cups. Scan the bag, log the brew and adjust the grind.",
    "stack": "Web app · Gemini scan · Cloudflare",
    "mockHtml": "scan bag <span class=\"g\">✓</span> <span class=\"dim\">gemini</span><br>brew 1 <span class=\"arrg\" aria-hidden=\"true\">&#8594;</span> adjust grind<br>brew 2 <span class=\"arrg\" aria-hidden=\"true\">&#8594;</span> adjust ratio<br>brew 3 <span class=\"y\">dialed in ✓</span>",
    "points": [
      "Promise: dial in a new bag in 3 cups",
      "Bag scanning with Gemini, editable pour timeline",
      "Grind size converter across 25 grinders, one number back",
      "Accounts, persistent login, deployed on Cloudflare"
    ]
  },
  {
    "title": "Customer Churn Analysis",
    "category": "AI & ML",
    "color": "#b3541e",
    "role": "Personal project",
    "status": "Data analysis",
    "metricLabel": "Finding",
    "metricValue": "0.77 correlation",
    "link": "https://github.com/Muhammad-Abdul-Moiz",
    "outcome": "Which customers are about to leave and what is it worth? An analysis that put a number on churn instead of a hunch.",
    "stack": "Python · SQL · Pandas",
    "mockHtml": "escalation and churn <span class=\"y\">0.77</span><br>monthly revenue <span class=\"y\">$73.94K</span><br>queries in SQL <span class=\"g\">✓</span><br>analysis in Pandas <span class=\"g\">✓</span>",
    "points": [
      "0.77 correlation between escalation and churn found in the data",
      "$73.94K in monthly revenue tied to the churn picture",
      "SQL for extraction, Pandas for analysis"
    ]
  },
  {
    "title": "Hospital Management System",
    "category": "Experiments",
    "color": "#0f766e",
    "role": "Personal project",
    "status": "Working system",
    "metricLabel": "Pattern",
    "metricValue": "MVC",
    "link": "https://github.com/Muhammad-Abdul-Moiz",
    "outcome": "Patients, records and operations in one system, built on MVC so the data, the logic and the interface each stay in their lane.",
    "stack": "Python · MySQL · MVC",
    "mockHtml": "model <span class=\"dim arrg\">&#8594;</span> MySQL <span class=\"g\">✓</span><br>view <span class=\"dim arrg\">&#8594;</span> interface<br>controller <span class=\"dim arrg\">&#8594;</span> rules<br>separation of concerns <span class=\"g\">✓</span>",
    "points": [
      "Python and MySQL hospital management system",
      "MVC architecture keeping data, logic and interface separate"
    ]
  },
  {
    "title": "Automatic Plant Irrigation",
    "category": "Experiments",
    "color": "#4d7c0f",
    "role": "Personal project",
    "status": "IoT build",
    "metricLabel": "Build",
    "metricValue": "IoT system",
    "link": "https://github.com/Muhammad-Abdul-Moiz",
    "outcome": "A plant that waters itself: sensors read the soil, an Arduino decides and the watering happens without anyone remembering.",
    "stack": "Python · Arduino · IoT",
    "mockHtml": "soil moisture <span class=\"y\">low</span><br>arduino <span class=\"arrg\" aria-hidden=\"true\">&#8594;</span> pump <span class=\"g\">on</span><br>soil moisture <span class=\"g\">ok</span><br>pump <span class=\"dim\">off · logged</span>",
    "points": [
      "Automatic irrigation driven by soil moisture sensing",
      "Python and Arduino working together as an IoT system"
    ]
  }
];

export const posts: Post[] = [
  {
    "slug": "careerbot-asks-first",
    "category": "AI agents · CareerBot",
    "color": "#2563eb",
    "word": "approve?",
    "title": "Why CareerBot asks before it applies",
    "excerpt": "An agent that applies to jobs for you is easy to build and easy to regret. The interesting part of CareerBot is where it stops.",
    "lede": "CareerBot pulls jobs from 37 public sources, scores each one against a CV and can fill in the application. The feature I care about most is none of those. It is the pause before anything is submitted.",
    "bodyHtml": "<h2>The problem with full automation</h2><p>Job applications look like a form filling problem, so the obvious build is to scrape, match, submit and repeat. But an application is not a form. It is a claim about a person, sent to another person, in that person&rsquo;s name. If the match is wrong, the CV is tailored badly or a question gets answered with a confident guess, the cost lands on the applicant, not on the software.</p><p>So CareerBot is built as a copilot, not a replacement. The agents do the tedious half of the work and a human keeps every decision that matters.</p><h2>Where the human sits</h2><ul><li><b>Discovery is automated:</b> 37 public job sources feed one pipeline instead of thirty seven tabs.</li><li><b>Scoring is automated:</b> every job gets a fit score from 0 to 100 against the CV, so the list arrives ranked, not raw.</li><li><b>Approval is human:</b> nothing is submitted until the person has seen the job, the score and the tailored documents and said yes.</li><li><b>Proof is kept:</b> each submitted application saves screenshot proof of what was actually sent.</li></ul><div class=\"post-callout\">The rule I built around: automate the searching and the paperwork, never the judgement. An agent can be wrong about a fit score; it should never get to be wrong on your behalf, in public, without asking.</div><h2>What this changed in the design</h2><p>Putting approval in the middle reshaped everything around it. The matcher has to explain a score well enough for a person to disagree with it. The tailored CV has to be readable before it is sendable. And the pipeline needs a record with the link, description, exact documents and proof, because &ldquo;the agent applied somewhere&rdquo; is not an answer anyone can act on.</p><p>It is slower than one click mass applying. That is the point. A short list of applications you actually approved beats a long list you have to apologise for.</p>"
  },
  {
    "slug": "gentleswirl-grind-converter",
    "category": "Web · GentleSwirl",
    "color": "#0e7c74",
    "word": "3 cups",
    "title": "One number, then taste: GentleSwirl&rsquo;s grind converter",
    "excerpt": "A recipe says &ldquo;25 clicks&rdquo; on a grinder you don&rsquo;t own. GentleSwirl turns that into one starting number on yours. Then your next three cups do the rest.",
    "lede": "GentleSwirl is my coffee app for phone and web, built around one promise: dial in a new bag in 3 cups. The grind size converter exists because recipes are written in someone else&rsquo;s grinder settings.",
    "bodyHtml": "<h2>The translation problem</h2><p>Every pour over recipe names a grind setting and every grinder counts differently: clicks, numbers, rotations and steps. &ldquo;Medium fine&rdquo; on one grinder is not the same particle size on another, so a recipe that worked for its author can choke or run fast in your kitchen for reasons that have nothing to do with your technique.</p><p>The converter covers 25 grinders. You pick the grinder the recipe was written for, pick yours and enter the setting. You get one number back.</p><h2>Why one number, not a range</h2><p>My first instinct was to show a bracket: start here, adjust within this window. It is more honest about the uncertainty and it is worse to use. Standing in a kitchen with a kettle going, nobody wants a confidence interval. They want a setting to dial in.</p><div class=\"post-callout\">So the converter gives a single starting number and the app earns the precision back over the next cups: log the brew, adjust the grind and by the third cup the bag is dialed in for your grinder, your water and your taste.</div><h2>The loop around it</h2><ul><li><b>Scan the bag:</b> Gemini reads the coffee details so the bag is on your shelf without typing.</li><li><b>Convert the setting:</b> one number on your grinder, with a swap button when you are going the other way.</li><li><b>Brew and log:</b> an editable pour timeline you can add to, duplicate and rearrange.</li><li><b>Adjust once:</b> each logged cup tells the next one what to change.</li></ul><p>A converter alone pretends two grinders are interchangeable. A converter inside a logging loop admits the truth: the first number gets you close and your own brews finish the job.</p>"
  },
  {
    "slug": "fraud-is-rare",
    "category": "Machine learning",
    "color": "#e80f1c",
    "word": "99.2%",
    "title": "Fraud is rare. That&rsquo;s the whole problem.",
    "excerpt": "A fraud model can be 99% accurate and completely useless. Building one that reached 99.2% AUC ROC meant fixing the evaluation before the model.",
    "lede": "Credit card fraud detection is the project that taught me to distrust accuracy. When almost every transaction is legitimate, a model that approves everything looks excellent right up until it matters.",
    "bodyHtml": "<h2>Accuracy lies on imbalanced data</h2><p>If fraud is a tiny fraction of transactions, &ldquo;never flag anything&rdquo; scores near perfect accuracy and catches zero fraud. The metric rewards the model for ignoring exactly the cases it exists to find. So the first decision in this project was not the algorithm. It was refusing to judge it by accuracy.</p><p>Instead the model is evaluated on AUC ROC, which measures how well it ranks fraudulent transactions above legitimate ones across thresholds. That is the question a fraud system actually answers: which transactions deserve a second look first?</p><h2>What went into the model</h2><ul><li><b>SMOTE resampling:</b> synthetic minority examples so the classifier sees enough fraud to learn its shape instead of memorising &ldquo;approve&rdquo;.</li><li><b>XGBoost:</b> gradient boosted trees, strong on tabular transaction data and fast to iterate on.</li><li><b>Held out evaluation:</b> the 99.2% AUC ROC is measured on transactions the model never trained on.</li><li><b>A FastAPI service:</b> the model sits behind a REST endpoint, because a notebook result helps nobody at checkout.</li></ul><div class=\"post-callout\">The lesson I took from this build: on imbalanced problems, the evaluation is the product. Choose the metric that matches the real cost of being wrong, then let the model compete against that.</div><h2>Serving it like it matters</h2><p>Wrapping the model in FastAPI changed how I thought about the output. A probability is more useful than a verdict: the calling system can set its own threshold for blocking, flagging or letting a transaction through and that threshold is a business decision, not a modelling one. The model&rsquo;s job is to rank well; the system&rsquo;s job is to decide.</p>"
  }
];

export const trendingTopics: { group: string; topics: { label: string; query: string }[] }[] = [
  {
    "group": "Finance",
    "topics": [
      {
        "label": "AI agents in banking with weak governance",
        "query": "agents approval"
      },
      {
        "label": "Agentic AI permission and consent",
        "query": "approval human"
      },
      {
        "label": "Stablecoins in corporate treasuries",
        "query": "stablecoins treasuries"
      },
      {
        "label": "Silver gold and Bitcoin searches",
        "query": "silver bitcoin"
      }
    ]
  },
  {
    "group": "Healthcare",
    "topics": [
      {
        "label": "Chatbots reading lab results",
        "query": "chatbots lab"
      },
      {
        "label": "AI breast cancer screening",
        "query": "cancer screening"
      },
      {
        "label": "Mental health chatbots",
        "query": "mental health chatbots"
      },
      {
        "label": "GLP 1 side effects found by an LLM",
        "query": "glp side effects"
      },
      {
        "label": "Peptide stacks",
        "query": "peptide stacks"
      }
    ]
  },
  {
    "group": "Technology",
    "topics": [
      {
        "label": "AI agents doing regulatory paperwork",
        "query": "agents paperwork"
      },
      {
        "label": "Wearables connected to care",
        "query": "wearables care"
      },
      {
        "label": "Cybersecurity breaches",
        "query": "cybersecurity breaches"
      }
    ]
  }
];

export const timelineGroups: TimelineGroup[] = [
  {
    "id": "tl-education",
    "title": "Education",
    "number": "01",
    "note": null,
    "items": [
      {
        "when": "2024 to 2028",
        "title": "BS Information Technology",
        "where": "MNS University of Agriculture, Multan",
        "bodyHtml": "Department of Information &amp; Emerging Technologies, Faculty of Computing. Coursework: <b>Data Structures, Databases, AI &amp; ML, Software Engineering and Computer Networks</b>, with a project alongside nearly every course."
      },
      {
        "when": "2024",
        "title": "Intermediate in Computer Science",
        "where": "Aspire College, Multan",
        "bodyHtml": null
      },
      {
        "when": "2022",
        "title": "Matriculation in Computer Science",
        "where": "Nishat High School, Multan",
        "bodyHtml": null
      }
    ]
  },
  {
    "id": "tl-experience",
    "title": "Experience",
    "number": "02",
    "note": null,
    "items": [
      {
        "when": "MAR to DEC 2022",
        "title": "Digital Operations Intern",
        "where": "Affan Textile · Multan",
        "bodyHtml": "Ran digital campaigns that <b>improved online engagement by 25%</b> and wrote technical documentation for the company&rsquo;s digital transformation work. First taste of work where the numbers were someone else&rsquo;s business."
      },
      {
        "when": "ALONGSIDE THE DEGREE",
        "title": "Web Design &amp; Development: client websites",
        "where": "Delivered for real clients",
        "bodyHtml": "Websites designed and delivered for a recruitment agency, a consulting firm, a business services company, a technology company and an online shop.",
        "clientSites": [
          {
            "label": "selectionandhiring.co.uk",
            "href": "https://selectionandhiring.co.uk"
          },
          {
            "label": "htrconsultant.com",
            "href": "https://htrconsultant.com"
          },
          {
            "label": "assisthub.ae",
            "href": null
          },
          {
            "label": "qubitxinnovation.com",
            "href": null
          },
          {
            "label": "cnicht.uk",
            "href": null
          }
        ]
      },
      {
        "when": "ON CAMPUS",
        "title": "Campus Ambassador",
        "where": "AIESEC Pakistan",
        "bodyHtml": "Representing AIESEC on campus and connecting students to its programmes. Also a <b>former member of Naqsh</b>."
      }
    ]
  }
];

export const certifications: { issuer: string; name: string }[] = [
  {
    "issuer": "LUMSx",
    "name": "Machine Learning"
  },
  {
    "issuer": "LUMS",
    "name": "Business Communication and AI"
  },
  {
    "issuer": "IEEE SSUET",
    "name": "Data and AI in Practice"
  },
  {
    "issuer": "IBM",
    "name": "Generative AI and LLMs"
  },
  {
    "issuer": "IBM",
    "name": "EDA for ML"
  },
  {
    "issuer": "Pak Angels",
    "name": "GenAI"
  },
  {
    "issuer": "Forage",
    "name": "JP Morgan and Deloitte Simulations"
  },
  {
    "issuer": "2026",
    "name": "Micathon 26"
  }
];
