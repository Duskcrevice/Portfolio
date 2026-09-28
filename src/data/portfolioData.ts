export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: string;
  categoryLabel: string;
  year: string;
  description: string;
  fullOverview: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  technologies: string[];
  architectureNotes?: string[];
  metrics?: { label: string; value: string }[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  skills: {
    name: string;
    focus: string;
    proficiency: 'Core' | 'Advanced' | 'Proficient';
  }[];
}

export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: 'Education' | 'Hackathon' | 'Project' | 'Engineering';
  description: string;
  highlights: string[];
  tags: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  category: string;
  description: string;
  metric?: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    role: string;
    shortBio: string;
    education: string;
    university: string;
    location: string;
    email: string;
    status: string;
    social: {
      github: string;
      linkedin: string;
      email: string;
      twitter?: string;
    };
  };
  projects: Project[];
  skills: SkillCategory[];
  timeline: TimelineItem[];
  achievements: AchievementItem[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Krishn Chomal",
    role: "AI Developer & Product Builder",
    shortBio: "I build AI-powered products, web applications and digital experiences that turn ideas into working products.",
    education: "B.Tech CSE (AI & Data Science)",
    university: "JECRC University",
    location: "Jaipur, India",
    email: "krishnchomal08@gmail.com",
    status: "Open for AI Product & Engineering Roles",
    social: {
      github: "https://github.com/krishnchomal",
      linkedin: "https://linkedin.com/in/krishnchomal",
      email: "mailto:krishnchomal08@gmail.com",
      twitter: "https://x.com/krishnchomal",
    },
  },
  projects: [
    {
      id: "vaani-ai",
      title: "Vaani AI / Santhali Pathshala",
      tagline: "AI-powered vernacular education & linguistic preservation engine",
      category: "AI / Education / Translation",
      categoryLabel: "Vernacular EdTech & Speech AI",
      year: "2024",
      description: "An AI-powered vernacular education platform designed to make educational content more accessible through Santhali language support, translation, voice interaction and AI-assisted explanations.",
      fullOverview: "A pioneering indigenous language initiative designed to bridge the digital education divide for Santhali-speaking students and educators. Combining multi-modal generative AI, acoustic phonetic models, and curriculum adaptation, Vaani AI transforms standard regional academic syllabi into interactive audio, localized visual explanations, and conversational tutoring in native Ol Chiki and phonetic transcripts.",
      problem: "Over 7.5 million Santhali speakers face severe linguistic exclusion in standard STEM and digital classrooms, where instructional materials exist predominantly in English or Hindi without indigenous vernacular support.",
      solution: "Engineered a low-latency speech-to-text pipeline coupled with Gemini-driven contextual simplification to explain complex academic concepts in authentic vernacular idioms with voice feedback.",
      keyFeatures: [
        "Bi-directional Santhali-to-English/Hindi contextual translation",
        "Voice-first interaction with real-time waveform phonetics visualization",
        "Curriculum-aligned AI explanation generator for mathematics & science",
        "Dual-script rendering supporting both Ol Chiki script and Romanized phonetics",
        "Offline-capable low-bandwidth progressive caching for rural connectivity"
      ],
      technologies: [
        "Python",
        "Gemini API",
        "React",
        "Web Speech API",
        "Node.js",
        "Vector Embeddings",
        "Tailwind CSS"
      ],
      architectureNotes: [
        "Hybrid Speech Pipeline: Client-side audio capture with noise cancellation stream",
        "Contextual Grounding: RAG pipeline indexed on state educational board open curriculum texts",
        "Phonetic Mapping: Custom dictionary lexicon for indigenous domain terminology"
      ],
      metrics: [
        { label: "Dialect Support", value: "Santhali + Hindi" },
        { label: "Latency", value: "< 850ms" },
        { label: "Accessibility Target", value: "Tier 2/3 Rural" }
      ],
      githubUrl: "https://github.com/krishnchomal/vaani-ai",
      liveUrl: "https://vaani-ai.demo",
      featured: true,
    },
    {
      id: "ai-website-audit",
      title: "AI Website Audit System",
      tagline: "Autonomous UX & conversion intelligence engine for modern businesses",
      category: "AI / Automation / Web",
      categoryLabel: "UX Intelligence & Autonomous Audit",
      year: "2024",
      description: "A system concept that analyzes local business websites, compares their UX and conversion experience against modern standards, identifies weaknesses and generates personalized improvement recommendations.",
      fullOverview: "An automated intelligence platform built to diagnose small and mid-sized business websites. The engine crawls page layouts, visual hierarchies, mobile responsiveness, accessibility standards, and copy intent, benchmarked against top-converting modern web architectures. It generates actionable prioritized engineering and design roadmaps in seconds.",
      problem: "Local businesses frequently run outdated websites with broken mobile viewports, ambiguous CTAs, and slow loading times, losing up to 60% of potential inbound customers without knowing why.",
      solution: "Built an autonomous multi-step audit bot that captures DOM structure, visual renders, and performance metrics, synthesized by LLM reasoning into an executive design report.",
      keyFeatures: [
        "DOM & visual viewport capture with responsive viewport emulation",
        "Heuristic UX scoring across typography, contrast, hierarchy, and CTA clarity",
        "Automated competitive benchmarking against industry benchmarks",
        "Generates one-click tailored copy recommendations and CSS code snippets",
        "Interactive executive dashboard with downloadable audit reports"
      ],
      technologies: [
        "Python",
        "Puppeteer / Playwright",
        "Google AI Studio",
        "TypeScript",
        "React",
        "Tailwind CSS",
        "Express"
      ],
      architectureNotes: [
        "Headless Scraping Cluster: Concurrent headless browser instances collecting Lighthouse & DOM metrics",
        "Multimodal Reasoning: Screenshot visual parsing combined with structural DOM inspection",
        "Prompt Strategy: Structured JSON schema output enforcing strict categorization and impact severity"
      ],
      metrics: [
        { label: "Audit Turnaround", value: "30 Seconds" },
        { label: "Evaluation Vectors", value: "24 Checkpoints" },
        { label: "Report Precision", value: "Actionable Code" }
      ],
      githubUrl: "https://github.com/krishnchomal/website-audit-engine",
      liveUrl: "https://audit-ai.demo",
      featured: true,
    },
    {
      id: "ai-video-automation",
      title: "AI Video Automation Pipeline",
      tagline: "Autonomous end-to-end programmatic short-form video generation",
      category: "AI / Content Automation",
      categoryLabel: "Generative Media & Pipeline Engineering",
      year: "2024",
      description: "An automated workflow for generating short-form hypothetical videos using AI-assisted scripting, image/video generation, narration and editing.",
      fullOverview: "An algorithmic content automation pipeline that orchestrates the entire creative lifecycle of informative video production. From trending topic ingestion and dynamic script drafting, to programmatic scene composition, text-to-speech synchronization, and dynamic subtitle burn-in, the system renders finished high-retention video compositions with zero manual timeline intervention.",
      problem: "Creating high-quality educational short-form video requires 4 to 6 hours of manual editing per minute of video across scriptwriting, voiceover recording, b-roll search, and subtitling.",
      solution: "Engineered a headless orchestration engine leveraging FFmpeg, text-to-speech APIs, and generative imagery chained together with deterministic audio-sync cueing.",
      keyFeatures: [
        "Autonomous script structuring with narrative hook & pacing control",
        "Contextual scene generation with consistent artistic visual tokens",
        "Neural text-to-speech with natural intonation and audio normalization",
        "Word-level dynamic animated karaoke captions burned into video",
        "Headless render pipeline packaging 9:16 and 16:9 deliverables"
      ],
      technologies: [
        "Python",
        "FFmpeg",
        "MoviePy",
        "Gemini API",
        "Whisper",
        "Node.js",
        "React UI"
      ],
      architectureNotes: [
        "Event Queue Engine: Async task worker model handling video rendering and asset assembly",
        "Audio-Aligner: Whisper alignment timestamps for millisecond-precision subtitle sync",
        "Smart Composition: Canvas compositing with motion easing curves and sound effects mixing"
      ],
      metrics: [
        { label: "Render Pipeline", value: "100% Headless" },
        { label: "Production Time", value: "90s / Video" },
        { label: "Sync Precision", value: "±15ms Audio" }
      ],
      githubUrl: "https://github.com/krishnchomal/ai-video-pipeline",
      liveUrl: "https://video-automation.demo",
      featured: true,
    }
  ],
  skills: [
    {
      title: "Core Languages",
      subtitle: "Foundational programming & system development",
      skills: [
        { name: "Python", focus: "Data analysis, backend automation, AI model pipelines", proficiency: "Advanced" },
        { name: "C++", focus: "Algorithms, competitive problem solving, systems architecture", proficiency: "Advanced" },
        { name: "JavaScript", focus: "ESNext, asynchronous event loops, modern web runtimes", proficiency: "Advanced" },
        { name: "SQL", focus: "Relational queries, schema modeling, data pipelines", proficiency: "Proficient" }
      ]
    },
    {
      title: "AI & Model Engineering",
      subtitle: "Large language models, APIs & generative workflows",
      skills: [
        { name: "Gemini API", focus: "Multimodal understanding, structured JSON output, system prompts", proficiency: "Advanced" },
        { name: "Google AI Studio", focus: "Prompt prototyping, context caching, model tuning", proficiency: "Advanced" },
        { name: "AI APIs & Integrations", focus: "OpenAI, Anthropic, ElevenLabs, Whisper speech-to-text", proficiency: "Advanced" },
        { name: "Prompt Engineering", focus: "Chain-of-thought, few-shot conditioning, structured guardrails", proficiency: "Advanced" }
      ]
    },
    {
      title: "Frontend & Digital Products",
      subtitle: "High-craft user interfaces & responsive web applications",
      skills: [
        { name: "React", focus: "Modern hooks, component architecture, state management", proficiency: "Advanced" },
        { name: "HTML & CSS", focus: "Semantic markup, modern layout models, responsive viewports", proficiency: "Advanced" },
        { name: "Tailwind CSS", focus: "Design systems, fluid spacing math, editorial aesthetics", proficiency: "Advanced" },
        { name: "Motion & UI Craft", focus: "Micro-interactions, accessible transitions, performance", proficiency: "Proficient" }
      ]
    },
    {
      title: "Infrastructure & Automation",
      subtitle: "Developer toolchains, hosting & pipeline orchestrations",
      skills: [
        { name: "Node.js", focus: "Server runtimes, REST APIs, asynchronous task queues", proficiency: "Proficient" },
        { name: "Automation & Scripting", focus: "Headless browser scraping, batch pipelines, FFmpeg", proficiency: "Advanced" },
        { name: "Git & GitHub", focus: "Branching strategies, collaborative workflows, CI/CD", proficiency: "Advanced" },
        { name: "Vercel & Cloud Run", focus: "Edge deployments, preview staging, production hosting", proficiency: "Advanced" }
      ]
    }
  ],
  timeline: [
    {
      id: "edu-1",
      period: "2023 — Present",
      role: "B.Tech in Computer Science & Engineering",
      organization: "JECRC University",
      location: "Jaipur, India",
      type: "Education",
      description: "Specializing in Artificial Intelligence and Data Science. Rigorous coursework covering Data Structures & Algorithms, Machine Learning Foundations, Database Management Systems, and Statistical Modeling.",
      highlights: [
        "Focus on practical AI application architectures and scalable software engineering",
        "Active member of university technical clubs and algorithmic coding chapters",
        "Consistent academic excellence across core computational theory and hands-on labs"
      ],
      tags: ["AI & Data Science", "Computer Science", "Algorithms", "Mathematics"]
    },
    {
      id: "hack-1",
      period: "2024",
      role: "Hackathon Competitor & Project Lead",
      organization: "Smart India Hackathon (SIH)",
      location: "National Level, India",
      type: "Hackathon",
      description: "Led the software engineering architecture for an intensive national problem statement, synthesizing AI-assisted vernacular accessibility solutions under tight competition deadlines.",
      highlights: [
        "Achieved Top 20 national team recognition among thousands of competing collegiate institutions",
        "Architected end-to-end prototype integrating localized speech recognition with LLM reasoning",
        "Delivered live jury presentations demonstrating functional user flow and social impact"
      ],
      tags: ["Smart India Hackathon", "Top 20 Finalist", "Team Leadership", "AI Architecture"]
    },
    {
      id: "proj-1",
      period: "2024",
      role: "Independent AI Product Builder",
      organization: "Self-Initiated Products",
      location: "Remote / Digital",
      type: "Project",
      description: "Researched, designed, and deployed full-lifecycle AI products solving tangible bottlenecks in education, content generation, and website conversion auditing.",
      highlights: [
        "Engineered Vaani AI vernacular education engine with voice-assisted explanations",
        "Built automated website auditing engine converting DOM analysis into actionable design roadmaps",
        "Orchestrated automated multimedia content pipelines utilizing modern generative APIs"
      ],
      tags: ["Product Design", "Full Stack Development", "API Orchestration", "Rapid Prototyping"]
    },
    {
      id: "eng-1",
      period: "2023 — 2024",
      role: "Web Development & Technical Exploration",
      organization: "Developer Communities & Open Source",
      location: "Jaipur, India",
      type: "Engineering",
      description: "Deepened frontend and backend development fundamentals. Built responsive client applications, interactive web tools, and contributed to collaborative developer codebases.",
      highlights: [
        "Mastered modern React paradigms, TypeScript type safety, and Tailwind CSS utility systems",
        "Participated in developer bootcamps and intensive technical workshops on modern web stacks",
        "Refined UI engineering craft, focus on zero-slop typography, and accessibility best practices"
      ],
      tags: ["Modern React", "TypeScript", "UI/UX Craft", "Open Source"]
    }
  ],
  achievements: [
    {
      id: "ach-1",
      title: "Smart India Hackathon (SIH) Top 20 Team",
      organization: "Ministry of Education, Govt. of India",
      year: "2024",
      category: "National Competition",
      description: "Recognized as a Top 20 finalist team at India's premier nationwide hackathon for building high-impact technological solutions addressing critical national challenges.",
      metric: "Top 20 Nationwide"
    },
    {
      id: "ach-2",
      title: "Smart India Hackathon Participation & Internal Round Winner",
      organization: "JECRC University & SIH Evaluation Panel",
      year: "2024",
      category: "Collegiate & Regional",
      description: "Qualified through rigorous campus-level elimination rounds with high praise for technical execution, clean codebase design, and vernacular accessibility focus.",
      metric: "Campus Winner"
    },
    {
      id: "ach-3",
      title: "AI & Data Science Specialized Cohort",
      organization: "JECRC University Dept. of CSE",
      year: "2023 — 2027",
      category: "Academic Honor",
      description: "Selected into the specialized AI & Data Science engineering track, engaging with advanced algorithmic coursework, predictive analytics, and deep learning paradigms.",
      metric: "Specialized Track"
    },
    {
      id: "ach-4",
      title: "Intensive Developer Bootcamps & Workshops",
      organization: "Technical Developer Communities",
      year: "2023 — 2024",
      category: "Technical Upskilling",
      description: "Completed intensive technical programs in modern full-stack development, LLM engineering, and automated testing, applying principles directly to deployed portfolio projects.",
      metric: "100+ Hours Applied"
    },
    {
      id: "ach-5",
      title: "Multi-Disciplinary Project Delivery",
      organization: "Autonomous Product Engineering",
      year: "2024",
      category: "Product Innovation",
      description: "Engineered and deployed 3 complete AI-integrated applications spanning vernacular audio synthesis, automated headless web analysis, and media orchestration.",
      metric: "3 Shipped Products"
    }
  ]
};
