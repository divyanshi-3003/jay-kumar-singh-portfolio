export const PORTFOLIO_DATA = {
  profile: {
    name: "Jay Kumar Singh",
    initials: "JS",
    role: "Computer Science Student & Full-Stack Developer",
    tagline:
      "Building practical web applications, AI-assisted study tools, and clean systems software with JavaScript, React, TypeScript, and C.",
    introParagraphs: [
      "I am a Computer Science undergraduate passionate about turning everyday student and developer workflows into fast, reliable web applications. My work focuses on clear architecture, zero-bloat interfaces, and thoughtful integration of modern AI APIs.",
      "Using tools like Google AI Studio and Google Antigravity alongside React, TypeScript, Node.js, and Supabase, I design software that works seamlessly offline or in the cloud—from AI-powered quiz generators to explainable academic planners."
    ],
    location: "India",
    availability: "Open to Internships & Collaborative Projects",
    email: "jaisingh804453@gmail.com",
    githubUrl: "https://github.com/divyanshi-3003",
    githubHandle: "divyanshi-3003",
    vercelUrl: "https://vercel.com/xyz-ef4a",
    studentId: "R25EF076",
    stats: [
      { value: "5+", label: "Shipped Web & Systems Projects" },
      { value: "React / TS", label: "Frontend & UI Engineering" },
      { value: "Gemini API", label: "AI Workflow Integration" }
    ]
  },

  education: [
    {
      degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
      institution: "Undergraduate Engineering Program (Reg. ID: R25EF076)",
      period: "2025 – 2029 (Expected)",
      status: "In Progress",
      highlights: [
        "Focused on Data Structures & Algorithms, Computer Programming in C, Web Application Architecture, and Database Systems.",
        "Building full-stack and zero-dependency web tools applying software engineering principles and AI-assisted development."
      ],
      coursework: [
        "Programming in C",
        "Data Structures & Algorithms",
        "Web Technologies",
        "Database Management Systems",
        "Object-Oriented Design"
      ]
    },
    {
      degree: "Applied AI & Modern Web Development Track",
      institution: "Google AI Studio & Google Antigravity Projects",
      period: "2026",
      status: "Hands-On Portfolio",
      highlights: [
        "Designed and deployed multi-feature applications integrating Gemini REST APIs, Supabase authentication/PostgreSQL, and Vercel CI/CD.",
        "Applied semantic HTML5, modern CSS Grid/custom properties, accessible ARIA patterns, and automated Node.js testing."
      ],
      coursework: [
        "Gemini REST API",
        "Prompt Grounding",
        "Responsive UI/UX",
        "Git & Vercel Deployment"
      ]
    }
  ],

  skills: [
    {
      category: "Languages",
      icon: "code",
      items: [
        { name: "JavaScript (ES6+)", level: "Primary" },
        { name: "TypeScript", level: "Proficient" },
        { name: "C", level: "Systems & DSA" },
        { name: "HTML5", level: "Semantic" },
        { name: "CSS3", level: "Grid / Flexbox" },
        { name: "SQL", level: "PostgreSQL" }
      ]
    },
    {
      category: "Frameworks & Libraries",
      icon: "layers",
      items: [
        { name: "React", level: "SPA & Hooks" },
        { name: "Vite", level: "Build Tooling" },
        { name: "Tailwind CSS", level: "Utility UI" },
        { name: "Node.js", level: "HTTP / APIs" }
      ]
    },
    {
      category: "AI, Backend & Cloud",
      icon: "cloud",
      items: [
        { name: "Google AI Studio", level: "Gemini API" },
        { name: "Supabase", level: "Auth & Postgres" },
        { name: "Vercel", level: "Deployments" },
        { name: "REST APIs", level: "JSON & Auth" }
      ]
    },
    {
      category: "Developer Tools",
      icon: "terminal",
      items: [
        { name: "Git & GitHub", level: "Version Control" },
        { name: "Google Antigravity", level: "AI Engineering" },
        { name: "VS Code", level: "IDE" },
        { name: "Chrome DevTools", level: "Profiling" }
      ]
    }
  ],

  projects: [
    {
      id: "quizforge",
      title: "QuizForge — AI Practice Question Generator",
      category: "ai",
      categoryLabel: "AI & Full-Stack",
      featured: true,
      summary:
        "Converts study notes, topic prompts, or uploaded PDF/DOCX/TXT files (up to 10 MB) into interactive, customizable quizzes with instant grading and analytics.",
      highlights: [
        "Zero-dependency Node.js backend (`node:http`, `node:zlib`) with `/api/extract-text` document parsing and IP rate limiting.",
        "Integrates Google AI Studio Gemini REST API with strict JSON grounding plus an offline study-note parser fallback.",
        "Supports Supabase PostgreSQL & Google OAuth sync, weak-topic analytics, and PDF/CSV/Anki exports."
      ],
      tech: ["JavaScript (ES Modules)", "Node.js", "Gemini API", "Supabase", "HTML5 / CSS3"],
      githubUrl: "https://github.com/divyanshi-3003/Question-Generator",
      codeTag: "Question-Generator"
    },
    {
      id: "studyflow",
      title: "StudyFlow — Academic Study Planner",
      category: "web",
      categoryLabel: "Productivity",
      featured: true,
      summary:
        "Full-CRUD academic planner featuring a 7-day study allocation chart, weekly schedule grid, subject goal tracking, and CSV export.",
      highlights: [
        "Built with React, TypeScript, and Tailwind CSS with modular state management and `localStorage` persistence.",
        "Includes interactive task status segmentation, priority/course filtering, and undo toast notifications."
      ],
      tech: ["React", "TypeScript", "Tailwind CSS", "Vite"],
      githubUrl: "https://github.com/divyanshi-3003/study-planner-jay-singh",
      codeTag: "study-planner-jay-singh"
    },
    {
      id: "assignflow",
      title: "AssignFlow — Explainable Deadline Planner",
      category: "web",
      categoryLabel: "Productivity",
      featured: false,
      summary:
        "Zero-dependency academic workload planner powered by an explainable 0–100 priority scoring engine and automated daily study block packer.",
      highlights: [
        "Evaluates urgency, grade weight, remaining effort, and user importance across three switchable planning strategies.",
        "Packs tasks into daily `Finish Task` or `Progress Sprint` sessions and exports pending deadlines to `.ics` calendars."
      ],
      tech: ["HTML5", "CSS3", "Vanilla JS", "Scoring Engine", ".ics Export"],
      githubUrl: null,
      codeTag: "assignment-deadline-planner"
    },
    {
      id: "campuspulse",
      title: "CampusPulse — Student Life & Coordinator Hub",
      category: "web",
      categoryLabel: "Productivity",
      featured: false,
      summary:
        "Dual-mode web application uniting a student productivity workspace with a coordinator studio for publishing campus events and urgent notices.",
      highlights: [
        "Students can match activities by interest, RSVP with 1-click deadline sync, and turn announcements into tracked tasks.",
        "Coordinators track seat capacity utilization, fill rates, and announcement read metrics in real time."
      ],
      tech: ["HTML5", "CSS3", "Vanilla JS", "localStorage", ".ics Export"],
      githubUrl: null,
      codeTag: "campus-pulse"
    },
    {
      id: "raster-c",
      title: "ASCII Raster Graphics Engine & Study Timer",
      category: "systems",
      categoryLabel: "Systems / C",
      featured: false,
      summary:
        "Low-level 2D graphics canvas implemented in C alongside a Pomodoro-enabled Smart Study Planner web dashboard.",
      highlights: [
        "Implements Bresenham's line algorithm, circles, triangles, and rectangles rendered onto an in-memory 2D character buffer in C.",
        "Paired with a lightweight study tracker featuring Focus/Short Break/Long Break timers and light/dark themes."
      ],
      tech: ["C", "Algorithms", "HTML5", "CSS3", "JavaScript"],
      githubUrl: "https://github.com/divyanshi-3003/R25EF076",
      codeTag: "R25EF076"
    }
  ],

  resumeHighlights: {
    summary:
      "Computer Science undergraduate focused on full-stack web engineering, AI-integrated educational tools, and clean algorithmic problem solving. Experienced in building zero-dependency Node.js services, React/TypeScript applications, and systems programs in C.",
    experience: [
      {
        title: "Full-Stack & AI App Developer (Academic & Personal Projects)",
        period: "2025 – Present",
        points: [
          "Architected QuizForge with Google AI Studio Gemini API, custom PDF/DOCX/TXT extraction in Node.js, and Supabase RLS persistence.",
          "Built StudyFlow in React + TypeScript with interactive workload analytics, weekly schedule grids, and CSV export.",
          "Engineered zero-dependency productivity platforms (AssignFlow, CampusPulse) with explainable priority scoring and `.ics` calendar integration."
        ]
      }
    ]
  }
};
