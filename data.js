/*
  data.js — the single source of truth for every word on the site.
  script.js reads these objects and renders the page from them.
  A future MCP server can read this same file to answer questions about Niladri.

  To edit content: change it here. You should never need to touch index.html for copy changes.
*/

const profile = {
  name: "Niladri Deb",
  location: "Mumbai, India",
  role: "Applied AI · Software Engineer",
  quote: "Python and SQL first, with tests on every change.",
  positioning: "Applied AI engineer building LLM tools grounded in real data",
  tagline: "I build LLM applications that stay accurate on real data.",
  intro:
    "I build LLM tools that answer from real data and show their work: a deployed text-to-SQL cricket stats assistant, LLM document review at Jio, and billing and backend features in a startup codebase. Python and SQL first, with tests on every change.",
  bio: [
    "I'm an applied AI engineer with a background in Computer Science and Physics. I build LLM applications that stay accurate on real data, so every number on screen traces back to a query.",
    "I've deployed a text-to-SQL cricket stats assistant with query guards and grounding checks, integrated Qwen LLMs into document review at Jio, and shipped billing and backend features at Arenaze. I'm strongest in Python, SQL, prompt engineering and LLM evaluation, and I've completed Anthropic's Building with the Claude API course.",
    "Cricket is where I've built my strongest proof so far, but the method carries anywhere: put the model on a short leash, test it, and let the data answer. I'm open to applied AI roles in any industry."
  ],
  email: "niladri.deb@hotmail.com",
  github: "https://github.com/Nilud7",
  githubHandle: "Nilud7",
  linkedin: "https://in.linkedin.com/in/niladri-deb",
  linkedinHandle: "niladri-deb",
  /* Résumé: page image for the on-site reader, plus the PDF (phone number removed for the public site). */
  resume: {
    title: "Niladri Deb · Résumé",
    kicker: "AI and software engineering roles · Dec 2026",
    pages: 1,
    folder: "assets/resume/",
    width: 1275,
    height: 1650,
    pdf: "assets/Niladri_Deb_Resume.pdf"
  },
  cricketBlog: "https://www.instagram.com/6stumps4bails22yardsandmore/",
  contactHeadline: "Let's build something that has to be right.",
  closing:
    "I'm looking for applied AI and software engineering roles. If you're building something that needs LLMs to be right, not just fluent, I'd like to hear about it."
};

/* Four headline numbers, one from each chapter of the career. `highlight` paints the number in sand. */
const stats = [
  { value: "37/37", caption: "Execution accuracy on a dev set · Cricket AI", highlight: true },
  { value: "-81%", caption: "DB queries per status poll, 16 → 3 · Arenaze" },
  { value: "27", caption: "States/circles in the DocChecker database · Jio", highlight: true },
  { value: "4 → All", caption: "Proteins RBPBind can predict after my rewrite · Ohio State" }
];

/* High school, shown under university education. */
const highSchool = {
  school: "Dhirubhai Ambani International School",
  place: "Mumbai, India",
  date: "May 2020",
  degree: "International Baccalaureate Diploma · 38/45",
  detail: "Higher Level Physics, Chemistry and Mathematics · ICSE (Class 10) 94%",
  activities: "Judo (national level, blue belt) · Model United Nations · Dance"
};

/*
  Newest first (the page reverses it to tell the story as chapters, oldest first).
  `chapter` is the heading for that chapter; the "now" entry closes the story.
*/
const experience = [
  {
    now: true,
    chapter: "What's next",
    role: "Now",
    org: "Independent projects",
    orgNote: "",
    place: "Mumbai",
    dates: "Dec 2026",
    points: [
      "Shipping Cricket AI v1.1 and this site's MCP server. Open to applied AI roles in any industry."
    ]
  },
  {
    chapter: "Shipping in a startup codebase",
    role: "Software Engineer",
    org: "Arenaze",
    orgNote: "Gaming café management platform",
    place: "",
    dates: "Oct 2026 – Nov 2026",
    points: [
      "Owned five Phase 0 performance tasks from the platform's architecture roadmap. Cut a PC's 2-second status poll from 16 database queries to 3 (-81%) by consolidating queries and moving background jobs to a fault-isolated sweeper, verified with before/after tests.",
      "Limited smart-plug control to 2 PCs per café with lease-based election, cutting writes from ~900 to ~6 UPDATEs a minute for a 30-PC café.",
      "Extended and hardened the variable time-band pricing engine (merged to main): 15-minute billing steps, per-machine and mode-weighted pricing, plus a pricing audit that fixed multi-leg billing edge cases.",
      "Shipped wallet-based member sessions with live countdowns, part-payment and top-up flows, and spoken session warnings driven by one shared rules module across the operator console and PC stations.",
      "Delivered via feature branches and PRs with 444 passing unit and Postgres integration tests, built with Claude Code from written specs."
    ]
  },
  {
    chapter: "LLMs meet real documents",
    role: "AI/ML Engineering Intern",
    org: "Jio Platforms Limited",
    orgNote: "",
    place: "Navi Mumbai",
    dates: "Feb 2026 – Jul 2026",
    points: [
      "Designed prompts for and integrated Qwen LLMs into Jio Treasury Brain DocChecker to summarize differences and exceptions against a Gold Standard agreement, with .csv reports and redlines, backed by a Python/SQL database covering 27 states/circles.",
      "Built a Flask/SQLite Contract Management Portal with three-tier role-based access, and automated quality checks on ~50,000–60,000 Hindi/English dataset sentences with rule-based Python tools."
    ]
  },
  {
    chapter: "Teaching what I learned",
    role: "Physics, CS and Math Lab Assistant",
    org: "Ohio Wesleyan University",
    orgNote: "Part-time",
    place: "Delaware, Ohio",
    dates: "Aug 2022 – May 2025",
    points: [
      "Helped at least 20 students a week with homework and exam prep in Physics, Computer Science and Math, from introductory to advanced courses.",
      "Graded labs and quizzes for the Physics and Astronomy Department (Aug 2022 – May 2024)."
    ]
  },
  {
    chapter: "Physics, code and research",
    role: "Undergraduate Researcher",
    org: "The Ohio State University",
    orgNote: "Including Intel-sponsored research",
    place: "Columbus, Ohio",
    dates: "May 2022 – Jul 2023",
    points: [
      "Extended RBPBind's C++ code so it predicts RNA-protein binding for any protein with experimental data, not just four, and tested it in Python against published PUM2 measurements.",
      "Through the Ohio 5–OSU Summer Undergraduate Research Experience (SURE), studied contact resistance between bismuth and tungsten diselenide, a candidate next-generation semiconductor.",
      "Fabricated and characterized two novel MOSFETs for the OSU-Intel initiative using MBE, RHEED, PL/Raman spectroscopy and AFM, and presented findings at OSU and the OWU Summer Science Research Symposium."
    ]
  }
];

const education = {
  school: "Ohio Wesleyan University",
  place: "Delaware, Ohio, USA",
  degree: "B.A. Computer Science · B.S. Physics",
  date: "May 2025",
  detail: "GPA 3.56 / 4.0 · cum laude",
  honors: "Major GPA 3.64 · Golden Bishop Award · Florence Leas Prize · Dean's List 2021–2023 · International Baccalaureate Scholarship · Sigma Pi Sigma (Physics Honor Society) · Pi Mu Epsilon (Math Honor Society)",
  /* Courses taken at Ohio Wesleyan (no codes or grades). Shown folded under the education entry. */
  coursework: [
    {
      group: "Computer Science",
      items: [
        "Data Mining and Machine Learning", "Database Systems", "Algorithm Analysis and Design",
        "Theory of Computation", "Computer Systems and Architecture", "Computer Organization",
        "Paradigms of Computation", "Foundations of Computer Science",
        "Intermediate Computer Science and Data Structures", "Introduction to Computer Science and Programming"
      ]
    },
    {
      group: "Mathematics and Statistics",
      items: ["Applied Statistics", "Linear Algebra", "Multivariable Calculus", "Differential Equations", "Calculus II"]
    },
    {
      group: "Physics and Astronomy",
      items: [
        "Quantum Mechanics I", "Statistical Physics", "Electromagnetic Theory", "Mechanics", "Digital Electronics",
        "Advanced Physics Lab", "Contemporary Physics", "General Physics I and II (with labs)",
        "Physics Research (two semesters)", "Physics Seminar", "Astrophysics I", "Stars, Galaxies and Cosmology", "Space Exploration: Past, Present and Future"
      ]
    },
    {
      group: "Other courses",
      items: [
        "College Writing Seminar", "Myth, Legend, and Folklore for Storytellers and Gamers", "Human Geography", "Introduction to Psychology",
        "Introduction to Theatre", "Introduction to Women's and Gender Studies", "Religions of the West",
        "The Politics of Disability"
      ]
    }
  ]
};

/* Skills. TypeScript is deliberately left off: Arenaze work in it was done through Claude Code from written specs. */
const skills = [
  { group: "Languages", items: ["Python", "JavaScript", "SQL", "C++", "Java", "C", "HTML", "R", "MIPS assembly"] },
  {
    group: "AI / ML and LLMs",
    items: [
      "LLM API integration (Claude, Gemini, Qwen, Ollama)", "Text-to-SQL", "Prompt engineering",
      "Tool use", "RAG", "MCP", "AI agents and workflows", "Structured output validation", "LLM evaluation", "Claude Code", "NLP",
      "Indic-language NLP", "Pandas"
    ]
  },
  {
    group: "Backend and Data",
    items: [
      "Flask", "Node.js and Fastify (AI-assisted)", "REST APIs", "PostgreSQL", "DuckDB",
      "SQLite", "System design", "Unit and integration testing"
    ]
  },
  {
    group: "Tools and Platforms",
    items: [
      "Git/GitHub (PR workflow, GitHub Actions)", "Docker", "Render", "React/Vite",
      "Google Cloud Platform", "Azure", "Linux", "Tableau", "Jupyter Notebook", "BigQuery"
    ]
  },
  {
    group: "Quantitative and Scientific",
    items: [
      "Statistical analysis", "Error propagation", "Linear algebra", "Differential equations",
      "Fourier analysis", "Signal processing", "Experimental design", "Data collection"
    ]
  }
];

/* Campus leadership. `dates` is the overall span; per-role dates sit in `roles` where they differ. */
const leadership = [
  { org: "Phi Delta Theta", dates: "Mar 2022 – May 2025", roles: "Risk Manager (Mar 2022 – May 2023), Treasurer (Aug 2023 – Dec 2024), Philanthropy Chair (Aug 2023 – May 2024; led fundraisers for the Live Like Lou Foundation), Communications Officer (Apr 2024 – May 2025)" },
  { org: "Interfraternity Council", dates: "Jan 2024 – Dec 2024", roles: "VP Communications (elected Dec 2023)" },
  { org: "Society of Physics Students", dates: "Apr 2022 – Apr 2024", roles: "President, Treasurer" },
  { org: "Math, CS and DA Student Board", dates: "Sep 2022 – May 2025", roles: "Member, then Chair" },
  { org: "Physics and Astronomy Student Board", dates: "Sep 2022 – May 2024", roles: "Member" },
  { org: "Career Connection, Ohio Wesleyan", dates: "Aug 2024 – May 2025", roles: "Career Ambassador: reviewed students' resumes and cover letters and helped run career events" },
  { org: "OWU Cricket Club", dates: "Jan 2022 – Sep 2022", roles: "Captain and President" },
  { org: "Horizons International", dates: "Oct 2021 – Feb 2022", roles: "Media and Logistics Chair" },
  { org: "Wesleyan Council on Student Affairs", dates: "Nov 2021 – May 2022", roles: "Senator, Academic Affairs" },
  { org: "Camp Oh-Woo (first-year orientation)", dates: "Aug 2022 – Aug 2023", roles: "Service Camp Leader" }
];

/* Newest first. `url` links the certificate name to its verification page. `courses` lists the courses inside a multi-course certificate. */
const certifications = [
  {
    name: "Building with the Claude API", issuer: "Anthropic (Claude Academy)", date: "Dec 2026",
    url: "https://academy.claude.com/verify/0ac07c88f5edc7b366893c41e5384b31"
  },
  {
    name: "Python Developer Certification", issuer: "freeCodeCamp", date: "Apr 2026",
    url: "https://www.freecodecamp.org/certification/niladrideb/python-v9"
  },
  {
    name: "Google Data Analytics Professional Certificate", issuer: "Coursera", date: "Aug 2021",
    url: "https://coursera.org/verify/professional-cert/94L5V6NV6MB5",
    courses: [
      "Foundations: Data, Data, Everywhere", "Ask Questions to Make Data-Driven Decisions", "Prepare Data for Exploration",
      "Process Data from Dirty to Clean", "Analyze Data to Answer Questions", "Share Data Through the Art of Visualization",
      "Data Analysis with R Programming", "Google Data Analytics Capstone: Complete a Case Study"
    ]
  },
  {
    name: "IBM Data Science Professional Certificate", issuer: "Coursera", date: "Apr 2021",
    url: "https://coursera.org/verify/professional-cert/FJV9FCLSHBYA",
    repo: "https://github.com/Nilud7/Coursera_Capstone",
    courses: [
      "Data Science Foundations: Tools, Careers and Real-World Applications", "Essential Tools for Data Scientists: Git, Jupyter and More",
      "Data Science Methodology", "Python for Data Science and AI", "Python Project for Data Science",
      "Databases and SQL for Data Science with Python", "Data Analysis with Python", "Data Visualization with Python",
      "Machine Learning with Python", "Applied Data Science Capstone"
    ]
  }
];

/* Third-party coverage, shown under Career as "In the news". */
const press = [
  {
    title: "Knowledge Conductor",
    source: "Ohio Wesleyan University News",
    date: "Aug 2023",
    url: "https://www.owu.edu/news-media/details/knowledge-conductor/",
    note: "Profile of my Intel-sponsored semiconductor research at Ohio State."
  },
  {
    title: "Launch & Learn",
    source: "Ohio Wesleyan University News",
    date: "Sep 2024",
    url: "https://www.owu.edu/news-media/details/launch-learn/",
    note: "Feature on the travel-learning course to JAXA's space centers in Japan, with some of my photos."
  }
];

/*
  Projects. `size` controls the bento layout: "feature" (large), "wide", or "small".
  status: "Live" | "In progress" | "Planned" | "Completed" | "Paused".
  Leave `live` / `repo` empty and the link simply won't render.
  `muted: true` renders a minimal "coming soon" card (title + badge only).
*/
const projects = [
  {
    title: "Cricket AI: IPL Stats Assistant and Clip Copy Drafter",
    status: "Live",
    dates: "Oct 2026 – present",
    size: "feature",
    description:
      "Ask IPL questions in plain English. Gemini writes SQL over 1,243 matches and 295K deliveries of Cricsheet data, and the app shows the SQL alongside the results. 37/37 execution accuracy on a development set.",
    points: [
      "Keeps the model from inventing numbers: an AST allowlist guard and a read-only, sandboxed DuckDB gate every query, and a grounding check ties each figure to the result. 479 tests, GitHub Actions CI.",
      "An English/Hindi clip copy drafter writes length-limited headlines, descriptions and captions, with JSON validation, repair rounds and editor approval. Career stats come only from fixed SQL. 20/20 drafts passed checks.",
      "v1 deployed on Render in Docker. v1.1 in progress."
    ],
    tags: ["Python", "Flask", "DuckDB", "Gemini", "Docker"],
    live: "https://niladri-cricket-ai.onrender.com",
    liveNote: "Free hosting: may take a moment to wake up on first load.",
    repo: "https://github.com/Nilud7/niladri-cricket-ai",
    /* Screenshots: the first one shows on the card; all open in the on-page viewer. */
    shots: {
      title: "Cricket AI screenshots",
      kicker: "Live at niladri-cricket-ai.onrender.com",
      images: [
        { src: "assets/cricket-ai/answer-sql.webp", width: 1332, height: 504, alt: "Stats assistant answer for IPL 2026 top run scorers, next to the SQL that produced it", caption: "A plain-English answer, with the exact SQL that produced every number." },
        { src: "assets/cricket-ai/result-table.webp", width: 1334, height: 634, alt: "Result table of the top 10 IPL 2026 run scorers with runs, balls and innings", caption: "The full result table behind the answer." },
        { src: "assets/cricket-ai/ask.webp", width: 1344, height: 547, alt: "Stats assistant question box with example questions", caption: "Ask in plain English, or start from an example question." },
        { src: "assets/cricket-ai/clip-copy.webp", width: 1074, height: 522, alt: "Clip copy drafter input screen", caption: "Clip copy: paste commentary in Hindi or English and get headlines, descriptions and captions to edit and approve." }
      ]
    }
  },
  {
    title: "Jio Treasury Brain DocChecker",
    status: "Completed",
    dates: "Feb – Jul 2026",
    size: "small",
    description:
      "Qwen LLMs summarize differences and exceptions in agreements against a Gold Standard, producing .csv reports and redlines. Backed by a Python/SQL database covering 27 states/circles.",
    tags: ["Python", "SQL", "Qwen", "LLM document review"],
    live: "",
    repo: ""
  },
  {
    title: "Cricket AI Scout / Auction Analyst",
    status: "In progress",
    size: "small",
    description:
      "Early stage. The data downloader and loader are built; the analysis is next. Planned: win probability, batter vulnerability profiling and a fantasy optimizer.",
    tags: ["Python", "Applied ML"],
    live: "",
    repo: ""
  },
  {
    title: "This site + MCP server",
    status: "Live",
    size: "wide",
    description:
      "Hand-built in HTML, CSS and JS from a single data file. The \"Ask about Niladri\" box answers free-text questions with Gemini, grounded only in facts I've approved, with rate limits to stay on the free tier. The same Python service is an MCP server, so Claude and other assistants can look up my background with read-only tools.",
    points: [
      "MCP server (Streamable HTTP): add https://ask-niladri.onrender.com/mcp as a custom connector in Claude.",
      "FastAPI + FastMCP on Render's free plan; tests check that private details never reach the model."
    ],
    tags: ["Python", "FastAPI", "MCP", "Gemini", "JavaScript"],
    live: "https://ask-niladri.onrender.com",
    liveNote: "Free hosting sleeps when idle, so the first answer can take up to a minute.",
    repo: "https://github.com/Nilud7/ask-niladri"
  },
  {
    title: "DAVID",
    status: "Planned",
    size: "small",
    description:
      "Deb's Artificial Vision and Intelligence Devices. A planned modular multi-agent platform built around one shared computer-vision and reasoning core, so new domain agents can plug in. First agents planned for healthcare (skin-lesion triage, as a research prototype, not a medical tool) and sports analytics (talent scouting). Early planning stage; build not started yet.",
    tags: ["Multi-agent", "Computer vision", "Sports analytics"]
  },
  {
    title: "Earth-Field NMR (senior research)",
    status: "Completed",
    dates: "Aug 2024 – May 2025",
    size: "small",
    description:
      "Used Earth's own magnetic field for NMR to measure water's spin-lattice relaxation time: 2.65 ± 0.08 to 2.73 ± 0.05 s against an expected 2.5 s. A second experiment confirmed Curie's Law. Presented at the 2025 Physics senior research presentations.",
    tags: ["Experimental physics", "Data analysis", "Academic"],
    /* Read-online version of the paper: page images in `folder`, opened in a reader on this page. */
    paper: {
      title: "Earth-Field Nuclear Magnetic Resonance",
      kicker: "Senior research paper · Ohio Wesleyan University",
      width: 1075,
      height: 1521,
      pages: 22,
      folder: "assets/paper/",
      abstract:
        "This research utilized Earth-field nuclear magnetic resonance (EFNMR) to investigate the spin-lattice relaxation time (T1) of water and test the validity of the Curie Law. EFNMR is a technique in which we conduct NMR using Earth's magnetic field as the static magnetic field. To determine the spin-lattice relaxation time, we conducted experiments that involved measuring NMR signal outputs for different polarizing times. The study yielded the T1 value for water is between 2.65 ± 0.08 and 2.73 ± 0.05 seconds, which is reasonably close to the expected value of 2.5 seconds. In a separate experiment, we tested the Curie Law by measuring NMR signal output at different polarizing currents. This data revealed a linear relationship between them, demonstrating the direct proportionality between magnetization and the applied magnetic field."
    }
  },
  {
    title: "Breast cancer detection with k-NN",
    status: "Completed",
    dates: "Sep – Dec 2023",
    size: "small",
    description:
      "A k-Nearest Neighbors classifier written in C++ that detects breast cancer cells with 93% accuracy, using 11 attributes from over 550 cell samples.",
    tags: ["C++", "Machine learning", "Academic"],
    repo: "https://github.com/Nilud7/Detecting-Breast-Cancer-using-Machine-Learning"
  },
  {
    title: "MIPS simulator",
    status: "Completed",
    dates: "Feb – Apr 2023",
    size: "small",
    description:
      "A MIPS assembly simulator in C++ that implements the instruction set and basic I/O, matching key QtSpim features.",
    tags: ["C++", "MIPS assembly", "Academic"],
    repo: "https://github.com/Nilud7/MIPS-Simulator-using-Cpp"
  }
];

/*
  Ask-my-resume console in the hero. Each question shows a SQL-style query,
  and script.js computes the answer from the objects above (the `answer` key
  picks which resolver runs), so the console can never drift from the resume.
*/
/* The "Ask about Niladri" chat service (github.com/Nilud7/ask-niladri). Leave empty to hide the free-text box. */
const chatApi = "https://ask-niladri.onrender.com";

const consoleQueries = [
  {
    chip: "Arenaze impact?",
    question: "What did he speed up at Arenaze?",
    sql: "SELECT value, caption\nFROM stats\nWHERE caption LIKE '%Arenaze%';",
    answer: "arenaze"
  },
  {
    chip: "Where has he worked?",
    question: "Where has Niladri worked?",
    sql: "SELECT org, dates\nFROM experience\nWHERE role != 'Now'\nORDER BY start DESC;",
    answer: "worked"
  },
  {
    chip: "What's live?",
    question: "Which projects are live right now?",
    sql: "SELECT title, status\nFROM projects\nWHERE status = 'Live';",
    answer: "live"
  },
  {
    chip: "Education?",
    question: "Where did he study?",
    sql: "SELECT school, degree\nFROM education;",
    answer: "education"
  }
];
