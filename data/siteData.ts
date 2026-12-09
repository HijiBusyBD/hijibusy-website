// HijiBusy — AI-Native Digital Product & Education Platform
// All content data, types, and configuration

// ─── Core Config ────────────────────────────────────────────────────────────

export const siteConfig = {
  name: "HijiBusy",
  bengaliName: "হিজিবিজি",
  legalName: "HijiBusy",
  tagline: "Work Smarter, Grow Faster.",
  bengaliTagline: "কাজ হোক আরও সহজ, অগ্রগতি হোক আরও দ্রুত।",
  slogan: "Learn · Build · Automate",
  bengaliSlogan: "শিখুন · তৈরি করুন · স্বয়ংক্রিয় করুন",
  description:
    "HijiBusy is an AI-native digital product and technology education company — practical AI engineering, intelligent automation, advanced technical education and digital products.",
  bengaliDescription:
    "হিজিবিজি একটি AI-নেটিভ ডিজিটাল পণ্য ও প্রযুক্তি শিক্ষা প্রতিষ্ঠান — ব্যবহারিক AI ইঞ্জিনিয়ারিং, বুদ্ধিমান অটোমেশন, উন্নত প্রযুক্তি শিক্ষা এবং ডিজিটাল পণ্য।",
  domain: "hijibusy.com.bd",
  url: "https://hijibusy.com.bd",
  email: "contact@hijibusy.com.bd",
  whatsappNumber: "8801608567339",
  whatsappLink:
    "https://wa.me/8801608567339?text=Hello%20HijiBusy%20Team%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20courses%20and%20products.",
  github: "https://github.com/HijiBusyBD",
};

export const navigationLinks = [
  { name: "Home", href: "/", bengali: "হোম" },
  { name: "Automation Lab", href: "/automation", bengali: "অটোমেশন ল্যাব" },
  { name: "Academy", href: "/academy", bengali: "একাডেমি" },
  { name: "Digital Products", href: "/digital-products", bengali: "ডিজিটাল পণ্য" },
  { name: "Software", href: "/software", bengali: "সফটওয়্যার" },
  { name: "Resources", href: "/resources", bengali: "রিসোর্স" },
  { name: "About", href: "/about", bengali: "পরিচিতি" },
];

// ─── Academy Specializations ────────────────────────────────────────────────

export interface AcademySpec {
  id: string;
  title: string;
  bengaliTitle: string;
  slug: string;
  level: string;
  bengaliLevel: string;
  icon: string;
  color: string;
  description: string;
  bengaliDescription: string;
  courseCount: number;
}

export const academySpecializations: AcademySpec[] = [
  {
    id: "applied-genai",
    title: "Applied Generative AI",
    bengaliTitle: "অ্যাপ্লাইড জেনারেটিভ AI",
    slug: "applied-generative-ai",
    level: "Beginner → Intermediate",
    bengaliLevel: "শুরু থেকে মধ্যবর্তী",
    icon: "Sparkles",
    color: "violet",
    description:
      "Understand and apply modern generative AI — from prompt engineering and context design to responsible use and structured outputs.",
    bengaliDescription:
      "আধুনিক জেনারেটিভ AI বুঝুন এবং প্রয়োগ করুন — প্রম্পট ইঞ্জিনিয়ারিং, কনটেক্সট ডিজাইন থেকে দায়িত্বশীল ব্যবহার পর্যন্ত।",
    courseCount: 8,
  },
  {
    id: "ai-automation",
    title: "AI Automation Engineering",
    bengaliTitle: "AI অটোমেশন ইঞ্জিনিয়ারিং",
    slug: "ai-automation-engineering",
    level: "Beginner → Advanced",
    bengaliLevel: "শুরু থেকে উন্নত",
    icon: "Workflow",
    color: "blue",
    description:
      "Build real AI-powered automation — n8n workflow engineering, API integration, MCP, and enterprise-scale business automation.",
    bengaliDescription:
      "বাস্তব AI-চালিত অটোমেশন তৈরি করুন — n8n ওয়ার্কফ্লো, API ইন্টিগ্রেশন, MCP এবং এন্টারপ্রাইজ-স্তরের বিজনেস অটোমেশন।",
    courseCount: 8,
  },
  {
    id: "agentic-ai",
    title: "Agentic AI Engineering",
    bengaliTitle: "এজেন্টিক AI ইঞ্জিনিয়ারিং",
    slug: "agentic-ai-engineering",
    level: "Intermediate → Expert",
    bengaliLevel: "মধ্যবর্তী থেকে বিশেষজ্ঞ",
    icon: "Bot",
    color: "cyan",
    description:
      "Design and build production-grade AI agents — LangGraph, OpenAI Agents SDK, multi-agent orchestration, memory, and human-in-the-loop.",
    bengaliDescription:
      "প্রোডাকশন-গ্রেড AI এজেন্ট ডিজাইন ও তৈরি করুন — LangGraph, OpenAI Agents SDK, মাল্টি-এজেন্ট অর্কেস্ট্রেশন এবং মেমরি।",
    courseCount: 14,
  },
  {
    id: "llm-rag",
    title: "LLM & RAG Engineering",
    bengaliTitle: "LLM ও RAG ইঞ্জিনিয়ারিং",
    slug: "llm-rag-engineering",
    level: "Intermediate → Expert",
    bengaliLevel: "মধ্যবর্তী থেকে বিশেষজ্ঞ",
    icon: "Database",
    color: "emerald",
    description:
      "Build production-grade retrieval systems — embeddings, vector databases, advanced RAG, Graph RAG, hybrid search, and LLM fine-tuning.",
    bengaliDescription:
      "প্রোডাকশন-গ্রেড রিট্রিভাল সিস্টেম তৈরি করুন — এমবেডিং, ভেক্টর ডেটাবেস, উন্নত RAG এবং LLM ফাইন-টিউনিং।",
    courseCount: 14,
  },
  {
    id: "ai-infra",
    title: "AI Infrastructure & MLOps",
    bengaliTitle: "AI ইনফ্রাস্ট্রাকচার ও MLOps",
    slug: "ai-infrastructure-mlops",
    level: "Intermediate → Expert",
    bengaliLevel: "মধ্যবর্তী থেকে বিশেষজ্ঞ",
    icon: "Server",
    color: "orange",
    description:
      "Deploy, serve, and monitor AI systems — Linux, Docker, Kubernetes, GPU infrastructure, self-hosted LLMs, vLLM, and production LLMOps.",
    bengaliDescription:
      "AI সিস্টেম ডেপ্লয়, সার্ভ ও মনিটর করুন — Linux, Docker, Kubernetes, GPU ইনফ্রাস্ট্রাকচার এবং প্রোডাকশন LLMOps।",
    courseCount: 14,
  },
  {
    id: "ai-security",
    title: "AI Security & Governance",
    bengaliTitle: "AI সিকিউরিটি ও গভর্ন্যান্স",
    slug: "ai-security-governance",
    level: "Advanced",
    bengaliLevel: "উন্নত",
    icon: "Shield",
    color: "red",
    description:
      "Secure AI systems end-to-end — prompt injection defense, secure agent architecture, AI red teaming, governance, and enterprise risk.",
    bengaliDescription:
      "AI সিস্টেম সম্পূর্ণভাবে সুরক্ষিত করুন — প্রম্পট ইনজেকশন প্রতিরোধ, সিকিউর এজেন্ট আর্কিটেকচার এবং এন্টারপ্রাইজ ঝুঁকি।",
    courseCount: 10,
  },
  {
    id: "multimodal",
    title: "Multimodal AI & Emerging Tech",
    bengaliTitle: "মাল্টিমোডাল AI ও নতুন প্রযুক্তি",
    slug: "multimodal-ai-emerging-tech",
    level: "Intermediate → Expert",
    bengaliLevel: "মধ্যবর্তী থেকে বিশেষজ্ঞ",
    icon: "Eye",
    color: "pink",
    description:
      "Computer vision, voice agents, vision-language models, video intelligence, edge AI, and the frontier of multimodal systems.",
    bengaliDescription:
      "কম্পিউটার ভিশন, ভয়েস এজেন্ট, ভিশন-ল্যাঙ্গুয়েজ মডেল, ভিডিও ইন্টেলিজেন্স এবং এজ AI।",
    courseCount: 10,
  },
  {
    id: "ai-swe",
    title: "AI-Assisted Software Engineering",
    bengaliTitle: "AI-সহায়তায় সফটওয়্যার ইঞ্জিনিয়ারিং",
    slug: "ai-assisted-software-engineering",
    level: "Beginner → Expert",
    bengaliLevel: "শুরু থেকে বিশেষজ্ঞ",
    icon: "Code2",
    color: "indigo",
    description:
      "Build software with AI — agentic coding, specification-driven development, AI code review, automated testing, and autonomous dev agents.",
    bengaliDescription:
      "AI দিয়ে সফটওয়্যার তৈরি করুন — এজেন্টিক কোডিং, স্পেসিফিকেশন-চালিত ডেভেলপমেন্ট এবং স্বায়ত্তশাসিত ডেভেলপমেন্ট এজেন্ট।",
    courseCount: 10,
  },
];

// ─── Featured Courses ────────────────────────────────────────────────────────

export interface Course {
  id: string;
  title: string;
  bengaliTitle: string;
  slug: string;
  specialization: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "Beginner to Intermediate" | "Intermediate to Expert";
  bengaliLevel: string;
  duration: string;
  bengaliDuration: string;
  description: string;
  bengaliDescription: string;
  outcomes: string[];
  bengaliOutcomes: string[];
  curriculum: string[];
  bengaliCurriculum: string[];
  prerequisites: string;
  bengaliPrerequisites: string;
  featured: boolean;
  status: "available" | "upcoming";
}

export const featuredCourses: Course[] = [
  {
    id: "agentic-ai-foundations",
    title: "Foundations of Agentic AI",
    bengaliTitle: "এজেন্টিক AI-এর ভিত্তি",
    slug: "foundations-of-agentic-ai",
    specialization: "Agentic AI Engineering",
    level: "Intermediate",
    bengaliLevel: "মধ্যবর্তী",
    duration: "8 weeks",
    bengaliDuration: "৮ সপ্তাহ",
    description:
      "Build your first production-ready AI agents. Covers LLM tool calling, agent loops, ReAct patterns, and reliable agent design from first principles.",
    bengaliDescription:
      "আপনার প্রথম প্রোডাকশন-রেডি AI এজেন্ট তৈরি করুন। LLM টুল কলিং, এজেন্ট লুপ, ReAct প্যাটার্ন এবং নির্ভরযোগ্য এজেন্ট ডিজাইন শিখুন।",
    outcomes: [
      "Understand the architecture of modern AI agents",
      "Implement tool calling and function execution",
      "Build ReAct and Plan-and-Execute agents",
      "Handle agent errors and reliability",
      "Deploy a working agent to production",
    ],
    bengaliOutcomes: [
      "আধুনিক AI এজেন্টের আর্কিটেকচার বুঝুন",
      "টুল কলিং ও ফাংশন এক্সিকিউশন বাস্তবায়ন করুন",
      "ReAct ও Plan-and-Execute এজেন্ট তৈরি করুন",
      "এজেন্ট ত্রুটি ও নির্ভরযোগ্যতা পরিচালনা করুন",
      "একটি কার্যকর এজেন্ট প্রোডাকশনে ডেপ্লয় করুন",
    ],
    curriculum: [
      "LLM APIs and tool calling mechanics",
      "Agent loops: ReAct, CoT, Plan-and-Execute",
      "Tool definition and execution patterns",
      "Error handling and retry strategies",
      "Agent state and context management",
      "Human-in-the-loop integration",
      "Agent evaluation and testing",
      "Production deployment patterns",
    ],
    bengaliCurriculum: [
      "LLM API এবং টুল কলিং মেকানিক্স",
      "এজেন্ট লুপ: ReAct, CoT, Plan-and-Execute",
      "টুল ডেফিনিশন এবং এক্সিকিউশন প্যাটার্ন",
      "ত্রুটি পরিচালনা এবং রিট্রাই কৌশল",
      "এজেন্ট স্টেট ও কনটেক্সট ম্যানেজমেন্ট",
      "Human-in-the-loop ইন্টিগ্রেশন",
      "এজেন্ট মূল্যায়ন ও পরীক্ষা",
      "প্রোডাকশন ডেপ্লয়মেন্ট প্যাটার্ন",
    ],
    prerequisites: "Python basics, familiarity with LLM APIs (OpenAI or similar)",
    bengaliPrerequisites: "Python-এর মৌলিক জ্ঞান, LLM API-এর (OpenAI বা অনুরূপ) সাথে পরিচিতি",
    featured: true,
    status: "upcoming",
  },
  {
    id: "langgraph-fundamentals",
    title: "LangGraph Fundamentals",
    bengaliTitle: "LangGraph ফান্ডামেন্টালস",
    slug: "langgraph-fundamentals",
    specialization: "Agentic AI Engineering",
    level: "Intermediate",
    bengaliLevel: "মধ্যবর্তী",
    duration: "6 weeks",
    bengaliDuration: "৬ সপ্তাহ",
    description:
      "Master LangGraph for stateful, multi-step agent workflows. Build complex agent graphs with branching logic, persistent state, and human checkpoints.",
    bengaliDescription:
      "স্টেটফুল, মাল্টি-স্টেপ এজেন্ট ওয়ার্কফ্লোর জন্য LangGraph আয়ত্ত করুন। ব্রাঞ্চিং লজিক, পার্সিস্টেন্ট স্টেট এবং হিউম্যান চেকপয়েন্ট সহ জটিল এজেন্ট গ্রাফ তৈরি করুন।",
    outcomes: [
      "Build stateful agent graphs with LangGraph",
      "Implement conditional routing and branching",
      "Manage persistent state across agent steps",
      "Add human checkpoints and approval flows",
      "Build multi-agent subgraph systems",
    ],
    bengaliOutcomes: [
      "LangGraph দিয়ে স্টেটফুল এজেন্ট গ্রাফ তৈরি করুন",
      "কন্ডিশনাল রাউটিং ও ব্রাঞ্চিং বাস্তবায়ন করুন",
      "এজেন্ট ধাপে পার্সিস্টেন্ট স্টেট পরিচালনা করুন",
      "হিউম্যান চেকপয়েন্ট ও অনুমোদন ফ্লো যোগ করুন",
      "মাল্টি-এজেন্ট সাবগ্রাফ সিস্টেম তৈরি করুন",
    ],
    curriculum: [
      "LangGraph architecture and graph primitives",
      "State schemas and annotations",
      "Node functions and edge routing",
      "Conditional edges and branching",
      "Checkpointers and persistence",
      "Human-in-the-loop with interrupt",
      "Subgraphs and agent composition",
      "Streaming and real-time output",
    ],
    bengaliCurriculum: [
      "LangGraph আর্কিটেকচার ও গ্রাফ প্রিমিটিভস",
      "স্টেট স্কিমা ও অ্যানোটেশন",
      "নোড ফাংশন ও এজ রাউটিং",
      "কন্ডিশনাল এজ ও ব্রাঞ্চিং",
      "চেকপয়েন্টার ও পার্সিস্টেন্স",
      "Human-in-the-loop with interrupt",
      "সাবগ্রাফ ও এজেন্ট কম্পোজিশন",
      "স্ট্রিমিং ও রিয়েল-টাইম আউটপুট",
    ],
    prerequisites: "Foundations of Agentic AI or equivalent agent experience",
    bengaliPrerequisites: "এজেন্টিক AI-এর ভিত্তি কোর্স বা সমতুল্য অভিজ্ঞতা",
    featured: true,
    status: "upcoming",
  },
  {
    id: "n8n-automation-engineering",
    title: "n8n Automation Engineering",
    bengaliTitle: "n8n অটোমেশন ইঞ্জিনিয়ারিং",
    slug: "n8n-automation-engineering",
    specialization: "AI Automation Engineering",
    level: "Beginner to Intermediate",
    bengaliLevel: "শুরু থেকে মধ্যবর্তী",
    duration: "6 weeks",
    bengaliDuration: "৬ সপ্তাহ",
    description:
      "Build real-world automation workflows with n8n. Connect APIs, trigger AI actions, process documents, and automate repetitive business tasks at scale.",
    bengaliDescription:
      "n8n দিয়ে বাস্তব-জগতের অটোমেশন ওয়ার্কফ্লো তৈরি করুন। API সংযুক্ত করুন, AI অ্যাকশন ট্রিগার করুন এবং পুনরাবৃত্তিমূলক বিজনেস টাস্ক স্বয়ংক্রিয় করুন।",
    outcomes: [
      "Build, deploy and manage n8n workflows",
      "Connect third-party APIs with webhooks",
      "Integrate AI models into automation pipelines",
      "Process and transform data at scale",
      "Build error-resistant production workflows",
    ],
    bengaliOutcomes: [
      "n8n ওয়ার্কফ্লো তৈরি, ডেপ্লয় ও পরিচালনা করুন",
      "ওয়েবহুক দিয়ে থার্ড-পার্টি API সংযুক্ত করুন",
      "অটোমেশন পাইপলাইনে AI মডেল ইন্টিগ্রেট করুন",
      "স্কেলে ডেটা প্রসেস ও রূপান্তর করুন",
      "ত্রুটি-প্রতিরোধী প্রোডাকশন ওয়ার্কফ্লো তৈরি করুন",
    ],
    curriculum: [
      "n8n architecture and self-hosting",
      "Triggers, nodes, and workflow logic",
      "HTTP requests and webhook handling",
      "AI integrations (OpenAI, Anthropic, Groq)",
      "Data transformation and manipulation",
      "Error handling and retry logic",
      "Scheduling and event-driven workflows",
      "Real projects: email triage, content pipeline, lead automation",
    ],
    bengaliCurriculum: [
      "n8n আর্কিটেকচার ও সেলফ-হোস্টিং",
      "ট্রিগার, নোড এবং ওয়ার্কফ্লো লজিক",
      "HTTP রিকোয়েস্ট ও ওয়েবহুক হ্যান্ডলিং",
      "AI ইন্টিগ্রেশন (OpenAI, Anthropic, Groq)",
      "ডেটা ট্রান্সফর্মেশন ও ম্যানিপুলেশন",
      "ত্রুটি পরিচালনা ও রিট্রাই লজিক",
      "শিডিউলিং ও ইভেন্ট-চালিত ওয়ার্কফ্লো",
      "বাস্তব প্রজেক্ট: ইমেইল ট্রিয়াজ, কন্টেন্ট পাইপলাইন",
    ],
    prerequisites: "Basic understanding of web concepts and APIs",
    bengaliPrerequisites: "ওয়েব কনসেপ্ট ও API-এর মৌলিক ধারণা",
    featured: true,
    status: "upcoming",
  },
  {
    id: "rag-architecture",
    title: "RAG Architecture",
    bengaliTitle: "RAG আর্কিটেকচার",
    slug: "rag-architecture",
    specialization: "LLM & RAG Engineering",
    level: "Intermediate",
    bengaliLevel: "মধ্যবর্তী",
    duration: "8 weeks",
    bengaliDuration: "৮ সপ্তাহ",
    description:
      "Design and build production-grade retrieval-augmented generation systems. Covers embeddings, vector search, chunking strategies, reranking, and evaluation.",
    bengaliDescription:
      "প্রোডাকশন-গ্রেড রিট্রিভাল-অগমেন্টেড জেনারেশন সিস্টেম ডিজাইন ও তৈরি করুন। এমবেডিং, ভেক্টর সার্চ, চাংকিং কৌশল, রিরাংকিং এবং মূল্যায়ন শিখুন।",
    outcomes: [
      "Build a complete RAG pipeline from scratch",
      "Choose and configure vector databases",
      "Implement advanced chunking and embedding strategies",
      "Add hybrid search and semantic reranking",
      "Evaluate RAG systems with standard metrics",
    ],
    bengaliOutcomes: [
      "সম্পূর্ণ RAG পাইপলাইন স্ক্র্যাচ থেকে তৈরি করুন",
      "ভেক্টর ডেটাবেস বেছে নিন ও কনফিগার করুন",
      "উন্নত চাংকিং ও এমবেডিং কৌশল বাস্তবায়ন করুন",
      "হাইব্রিড সার্চ ও সিম্যান্টিক রিরাংকিং যোগ করুন",
      "স্ট্যান্ডার্ড মেট্রিক্স দিয়ে RAG সিস্টেম মূল্যায়ন করুন",
    ],
    curriculum: [
      "Embeddings: models, dimensions, and trade-offs",
      "Vector databases: Pinecone, Weaviate, pgvector, Chroma",
      "Chunking strategies and document preparation",
      "Retrieval mechanics and similarity search",
      "Hybrid search: BM25 + semantic",
      "Reranking with cross-encoders",
      "RAG evaluation: RAGAS, faithfulness, relevance",
      "Production RAG: caching, monitoring, latency",
    ],
    bengaliCurriculum: [
      "এমবেডিং: মডেল, ডাইমেনশন এবং ট্রেড-অফ",
      "ভেক্টর ডেটাবেস: Pinecone, Weaviate, pgvector, Chroma",
      "চাংকিং কৌশল ও ডকুমেন্ট প্রস্তুতি",
      "রিট্রিভাল মেকানিক্স ও সিমিলারিটি সার্চ",
      "হাইব্রিড সার্চ: BM25 + সিম্যান্টিক",
      "ক্রস-এনকোডার দিয়ে রিরাংকিং",
      "RAG মূল্যায়ন: RAGAS, faithfulness, relevance",
      "প্রোডাকশন RAG: ক্যাশিং, মনিটরিং, লেটেন্সি",
    ],
    prerequisites: "Python, familiarity with LLM APIs and basic ML concepts",
    bengaliPrerequisites: "Python, LLM API-এর পরিচিতি এবং মৌলিক ML ধারণা",
    featured: true,
    status: "upcoming",
  },
  {
    id: "prompt-engineering",
    title: "Prompt Engineering",
    bengaliTitle: "প্রম্পট ইঞ্জিনিয়ারিং",
    slug: "prompt-engineering",
    specialization: "Applied Generative AI",
    level: "Beginner to Intermediate",
    bengaliLevel: "শুরু থেকে মধ্যবর্তী",
    duration: "4 weeks",
    bengaliDuration: "৪ সপ্তাহ",
    description:
      "Write prompts that work reliably in production. Covers zero-shot, few-shot, chain-of-thought, structured outputs, and system prompt design.",
    bengaliDescription:
      "প্রোডাকশনে নির্ভরযোগ্যভাবে কাজ করে এমন প্রম্পট লিখুন। জিরো-শট, ফিউ-শট, চেইন-অফ-থট, স্ট্রাকচার্ড আউটপুট এবং সিস্টেম প্রম্পট ডিজাইন শিখুন।",
    outcomes: [
      "Write clear, consistent, production-ready prompts",
      "Apply zero-shot, few-shot, and CoT techniques",
      "Design system prompts for specific behaviors",
      "Get structured outputs (JSON, tables, formats)",
      "Debug and improve failing prompts",
    ],
    bengaliOutcomes: [
      "স্পষ্ট, সামঞ্জস্যপূর্ণ, প্রোডাকশন-রেডি প্রম্পট লিখুন",
      "জিরো-শট, ফিউ-শট এবং CoT কৌশল প্রয়োগ করুন",
      "নির্দিষ্ট আচরণের জন্য সিস্টেম প্রম্পট ডিজাইন করুন",
      "স্ট্রাকচার্ড আউটপুট (JSON, টেবিল, ফরম্যাট) পান",
      "ব্যর্থ প্রম্পট ডিবাগ ও উন্নত করুন",
    ],
    curriculum: [
      "How LLMs process prompts",
      "Zero-shot and few-shot techniques",
      "Chain-of-thought and reasoning prompts",
      "System prompts and role instructions",
      "Structured output with JSON schema",
      "Context management and token budgets",
      "Prompt injection and safety",
      "Evaluating prompt quality",
    ],
    bengaliCurriculum: [
      "LLM কীভাবে প্রম্পট প্রসেস করে",
      "জিরো-শট ও ফিউ-শট কৌশল",
      "চেইন-অফ-থট ও রিজনিং প্রম্পট",
      "সিস্টেম প্রম্পট ও রোল ইন্সট্রাকশন",
      "JSON স্কিমা দিয়ে স্ট্রাকচার্ড আউটপুট",
      "কনটেক্সট ম্যানেজমেন্ট ও টোকেন বাজেট",
      "প্রম্পট ইনজেকশন ও সেফটি",
      "প্রম্পট মান মূল্যায়ন",
    ],
    prerequisites: "No prerequisites — basic familiarity with ChatGPT or similar tools is helpful",
    bengaliPrerequisites: "কোনো পূর্বশর্ত নেই — ChatGPT বা অনুরূপ টুলের সাথে মৌলিক পরিচিতি সহায়ক",
    featured: true,
    status: "upcoming",
  },
  {
    id: "ai-infra-selfhosted-llm",
    title: "Self-Hosted LLM Deployment",
    bengaliTitle: "সেলফ-হোস্টেড LLM ডেপ্লয়মেন্ট",
    slug: "self-hosted-llm-deployment",
    specialization: "AI Infrastructure & MLOps",
    level: "Intermediate",
    bengaliLevel: "মধ্যবর্তী",
    duration: "6 weeks",
    bengaliDuration: "৬ সপ্তাহ",
    description:
      "Run open-weight LLMs on your own infrastructure. Ollama, vLLM, model serving APIs, GPU optimization, and production inference pipelines.",
    bengaliDescription:
      "আপনার নিজস্ব ইনফ্রাস্ট্রাকচারে ওপেন-ওয়েট LLM চালান। Ollama, vLLM, মডেল সার্ভিং API, GPU অপটিমাইজেশন এবং প্রোডাকশন ইনফারেন্স পাইপলাইন।",
    outcomes: [
      "Deploy Ollama and run local LLMs",
      "Configure vLLM for production inference",
      "Build and expose model serving APIs",
      "Optimize GPU memory and throughput",
      "Monitor inference latency and cost",
    ],
    bengaliOutcomes: [
      "Ollama ডেপ্লয় করুন ও লোকাল LLM চালান",
      "প্রোডাকশন ইনফারেন্সের জন্য vLLM কনফিগার করুন",
      "মডেল সার্ভিং API তৈরি ও এক্সপোজ করুন",
      "GPU মেমরি ও থ্রুপুট অপটিমাইজ করুন",
      "ইনফারেন্স লেটেন্সি ও খরচ মনিটর করুন",
    ],
    curriculum: [
      "Open-weight model landscape (Llama, Mistral, Qwen, Gemma)",
      "Ollama: install, run, and API integration",
      "vLLM: architecture, configuration, and performance",
      "Quantization: GGUF, AWQ, GPTQ",
      "GPU memory management and batching",
      "Building inference APIs with FastAPI",
      "Load balancing and horizontal scaling",
      "Monitoring with Prometheus and Grafana",
    ],
    bengaliCurriculum: [
      "ওপেন-ওয়েট মডেল ল্যান্ডস্কেপ (Llama, Mistral, Qwen, Gemma)",
      "Ollama: ইনস্টল, রান এবং API ইন্টিগ্রেশন",
      "vLLM: আর্কিটেকচার, কনফিগারেশন এবং পারফরম্যান্স",
      "কোয়ান্টাইজেশন: GGUF, AWQ, GPTQ",
      "GPU মেমরি ম্যানেজমেন্ট ও ব্যাচিং",
      "FastAPI দিয়ে ইনফারেন্স API তৈরি",
      "লোড ব্যালান্সিং ও হরিজন্টাল স্কেলিং",
      "Prometheus ও Grafana দিয়ে মনিটরিং",
    ],
    prerequisites: "Linux basics, Python, familiarity with Docker",
    bengaliPrerequisites: "Linux-এর মৌলিক জ্ঞান, Python, Docker-এর সাথে পরিচিতি",
    featured: false,
    status: "upcoming",
  },
];

// ─── Professional Programs ───────────────────────────────────────────────────

export interface ProfessionalProgram {
  id: string;
  title: string;
  bengaliTitle: string;
  slug: string;
  level: string;
  bengaliLevel: string;
  duration: string;
  bengaliDuration: string;
  description: string;
  bengaliDescription: string;
  modules: string[];
  bengaliModules: string[];
  capstone: string;
  bengaliCapstone: string;
  status: "available" | "upcoming";
}

export const professionalPrograms: ProfessionalProgram[] = [
  {
    id: "pro-ai-engineer",
    title: "Professional AI Engineer",
    bengaliTitle: "প্রফেশনাল AI ইঞ্জিনিয়ার",
    slug: "professional-ai-engineer",
    level: "Intermediate to Expert",
    bengaliLevel: "মধ্যবর্তী থেকে বিশেষজ্ঞ",
    duration: "6 months",
    bengaliDuration: "৬ মাস",
    description:
      "A comprehensive program covering the full AI engineering stack — Python, LLM APIs, RAG, agentic AI, LangGraph, tool integration, evaluation, deployment, and security. Designed for professionals building real AI products.",
    bengaliDescription:
      "সম্পূর্ণ AI ইঞ্জিনিয়ারিং স্ট্যাক কভার করে একটি ব্যাপক প্রোগ্রাম — Python, LLM API, RAG, এজেন্টিক AI, LangGraph, টুল ইন্টিগ্রেশন, মূল্যায়ন, ডেপ্লয়মেন্ট এবং সিকিউরিটি।",
    modules: [
      "Python for AI Engineering",
      "LLM APIs and Application Development",
      "Prompt Engineering and Context Design",
      "Embeddings and Semantic Search",
      "RAG Architecture and Production",
      "Foundations of Agentic AI",
      "LangGraph Development",
      "Tool Integration and MCP",
      "LLM Evaluation and Testing",
      "Deployment and Security",
    ],
    bengaliModules: [
      "AI ইঞ্জিনিয়ারিংয়ের জন্য Python",
      "LLM API ও অ্যাপ্লিকেশন ডেভেলপমেন্ট",
      "প্রম্পট ইঞ্জিনিয়ারিং ও কনটেক্সট ডিজাইন",
      "এমবেডিং ও সিম্যান্টিক সার্চ",
      "RAG আর্কিটেকচার ও প্রোডাকশন",
      "এজেন্টিক AI-এর ভিত্তি",
      "LangGraph ডেভেলপমেন্ট",
      "টুল ইন্টিগ্রেশন ও MCP",
      "LLM মূল্যায়ন ও পরীক্ষা",
      "ডেপ্লয়মেন্ট ও সিকিউরিটি",
    ],
    capstone: "Build and deploy a complete AI-powered application incorporating RAG, an AI agent, and automated workflows.",
    bengaliCapstone: "RAG, AI এজেন্ট এবং স্বয়ংক্রিয় ওয়ার্কফ্লো সহ একটি সম্পূর্ণ AI-চালিত অ্যাপ্লিকেশন তৈরি ও ডেপ্লয় করুন।",
    status: "upcoming",
  },
  {
    id: "advanced-agentic-architect",
    title: "Advanced Agentic AI Architect",
    bengaliTitle: "অ্যাডভান্সড এজেন্টিক AI আর্কিটেক্ট",
    slug: "advanced-agentic-ai-architect",
    level: "Expert",
    bengaliLevel: "বিশেষজ্ঞ",
    duration: "5 months",
    bengaliDuration: "৫ মাস",
    description:
      "The deepest program on agentic systems — multi-agent architecture, state and memory at scale, MCP, human supervision, reliability engineering, observability, and enterprise deployment.",
    bengaliDescription:
      "এজেন্টিক সিস্টেমের গভীরতম প্রোগ্রাম — মাল্টি-এজেন্ট আর্কিটেকচার, স্কেলে স্টেট ও মেমরি, MCP, হিউম্যান সুপারভিশন এবং এন্টারপ্রাইজ ডেপ্লয়মেন্ট।",
    modules: [
      "Advanced LangGraph and Subgraphs",
      "Multi-Agent Orchestration with CrewAI",
      "OpenAI Agents SDK and Google ADK",
      "Agent Memory and State at Scale",
      "MCP Architecture and Integration",
      "Human-in-the-Loop Engineering",
      "Agent Evaluation and Reliability",
      "Observability and Tracing",
      "Security for Agentic Systems",
      "Production Deployment and Scaling",
    ],
    bengaliModules: [
      "উন্নত LangGraph ও সাবগ্রাফ",
      "CrewAI দিয়ে মাল্টি-এজেন্ট অর্কেস্ট্রেশন",
      "OpenAI Agents SDK ও Google ADK",
      "স্কেলে এজেন্ট মেমরি ও স্টেট",
      "MCP আর্কিটেকচার ও ইন্টিগ্রেশন",
      "Human-in-the-Loop ইঞ্জিনিয়ারিং",
      "এজেন্ট মূল্যায়ন ও নির্ভরযোগ্যতা",
      "অবজার্ভেবিলিটি ও ট্রেসিং",
      "এজেন্টিক সিস্টেমের সিকিউরিটি",
      "প্রোডাকশন ডেপ্লয়মেন্ট ও স্কেলিং",
    ],
    capstone: "Design and implement a production multi-agent system for a real business use case with full observability and human oversight.",
    bengaliCapstone: "সম্পূর্ণ অবজার্ভেবিলিটি ও হিউম্যান ওভারসাইট সহ বাস্তব বিজনেস ব্যবহারের জন্য একটি প্রোডাকশন মাল্টি-এজেন্ট সিস্টেম ডিজাইন ও বাস্তবায়ন করুন।",
    status: "upcoming",
  },
  {
    id: "production-rag-engineer",
    title: "Production RAG Engineer",
    bengaliTitle: "প্রোডাকশন RAG ইঞ্জিনিয়ার",
    slug: "production-rag-engineer",
    level: "Intermediate to Expert",
    bengaliLevel: "মধ্যবর্তী থেকে বিশেষজ্ঞ",
    duration: "4 months",
    bengaliDuration: "৪ মাস",
    description:
      "Build enterprise-grade knowledge systems. Covers advanced document ingestion, embedding optimization, hybrid retrieval, Graph RAG, evaluation, security, and production deployment.",
    bengaliDescription:
      "এন্টারপ্রাইজ-গ্রেড নলেজ সিস্টেম তৈরি করুন। উন্নত ডকুমেন্ট ইনজেশন, এমবেডিং অপটিমাইজেশন, হাইব্রিড রিট্রিভাল, Graph RAG এবং প্রোডাকশন ডেপ্লয়মেন্ট।",
    modules: [
      "Advanced Document Ingestion and Processing",
      "Embedding Models and Optimization",
      "Vector Databases in Production",
      "Hybrid Search and Reranking",
      "Graph RAG Fundamentals",
      "Multimodal RAG",
      "RAG Evaluation and Benchmarking",
      "Security and Data Privacy in RAG",
    ],
    bengaliModules: [
      "উন্নত ডকুমেন্ট ইনজেশন ও প্রসেসিং",
      "এমবেডিং মডেল ও অপটিমাইজেশন",
      "প্রোডাকশনে ভেক্টর ডেটাবেস",
      "হাইব্রিড সার্চ ও রিরাংকিং",
      "Graph RAG ফান্ডামেন্টালস",
      "মাল্টিমোডাল RAG",
      "RAG মূল্যায়ন ও বেঞ্চমার্কিং",
      "RAG-এ সিকিউরিটি ও ডেটা প্রাইভেসি",
    ],
    capstone: "Build a production enterprise knowledge assistant with hybrid retrieval, evaluation, and monitoring.",
    bengaliCapstone: "হাইব্রিড রিট্রিভাল, মূল্যায়ন ও মনিটরিং সহ একটি প্রোডাকশন এন্টারপ্রাইজ নলেজ অ্যাসিস্ট্যান্ট তৈরি করুন।",
    status: "upcoming",
  },
  {
    id: "ai-automation-architect",
    title: "AI Automation Architect",
    bengaliTitle: "AI অটোমেশন আর্কিটেক্ট",
    slug: "ai-automation-architect",
    level: "Intermediate to Expert",
    bengaliLevel: "মধ্যবর্তী থেকে বিশেষজ্ঞ",
    duration: "4 months",
    bengaliDuration: "৪ মাস",
    description:
      "Design and operate AI-powered business automation at scale. n8n engineering, API architecture, MCP, multi-agent workflow design, security, and operational monitoring.",
    bengaliDescription:
      "স্কেলে AI-চালিত বিজনেস অটোমেশন ডিজাইন ও পরিচালনা করুন। n8n ইঞ্জিনিয়ারিং, API আর্কিটেকচার, MCP, মাল্টি-এজেন্ট ওয়ার্কফ্লো ডিজাইন এবং অপারেশনাল মনিটরিং।",
    modules: [
      "Advanced n8n Engineering",
      "API Architecture and Design",
      "MCP Integration and Automation",
      "AI Workflow Design Patterns",
      "Multi-Agent Integration",
      "Business Process Analysis",
      "Security and Human Supervision",
      "Operational Monitoring and Alerting",
    ],
    bengaliModules: [
      "উন্নত n8n ইঞ্জিনিয়ারিং",
      "API আর্কিটেকচার ও ডিজাইন",
      "MCP ইন্টিগ্রেশন ও অটোমেশন",
      "AI ওয়ার্কফ্লো ডিজাইন প্যাটার্ন",
      "মাল্টি-এজেন্ট ইন্টিগ্রেশন",
      "বিজনেস প্রসেস বিশ্লেষণ",
      "সিকিউরিটি ও হিউম্যান সুপারভিশন",
      "অপারেশনাল মনিটরিং ও অ্যালার্টিং",
    ],
    capstone: "Design and deploy an end-to-end AI automation system for a complete business workflow with monitoring and human oversight.",
    bengaliCapstone: "মনিটরিং ও হিউম্যান ওভারসাইট সহ একটি সম্পূর্ণ বিজনেস ওয়ার্কফ্লোর জন্য এন্ড-টু-এন্ড AI অটোমেশন সিস্টেম ডিজাইন ও ডেপ্লয় করুন।",
    status: "upcoming",
  },
  {
    id: "ai-infra-mlops-engineer",
    title: "AI Infrastructure & LLMOps Engineer",
    bengaliTitle: "AI ইনফ্রাস্ট্রাকচার ও LLMOps ইঞ্জিনিয়ার",
    slug: "ai-infrastructure-llmops-engineer",
    level: "Intermediate to Expert",
    bengaliLevel: "মধ্যবর্তী থেকে বিশেষজ্ঞ",
    duration: "5 months",
    bengaliDuration: "৫ মাস",
    description:
      "Own AI infrastructure end-to-end. Linux, containers, GPU infrastructure, model serving, vLLM, Kubernetes, cloud deployment, monitoring, and cost engineering.",
    bengaliDescription:
      "AI ইনফ্রাস্ট্রাকচার এন্ড-টু-এন্ড পরিচালনা করুন। Linux, কন্টেইনার, GPU ইনফ্রাস্ট্রাকচার, মডেল সার্ভিং, vLLM, Kubernetes, ক্লাউড ডেপ্লয়মেন্ট এবং খরচ ইঞ্জিনিয়ারিং।",
    modules: [
      "Linux for AI Engineers",
      "Docker and Containerization",
      "Kubernetes for AI Workloads",
      "GPU Infrastructure and Optimization",
      "Self-Hosted LLM Deployment",
      "vLLM and Production Model Serving",
      "Cloud AI Architecture (AWS)",
      "LLMOps: CI/CD and Monitoring",
    ],
    bengaliModules: [
      "AI ইঞ্জিনিয়ারদের জন্য Linux",
      "Docker ও কন্টেইনারাইজেশন",
      "AI ওয়ার্কলোডের জন্য Kubernetes",
      "GPU ইনফ্রাস্ট্রাকচার ও অপটিমাইজেশন",
      "সেলফ-হোস্টেড LLM ডেপ্লয়মেন্ট",
      "vLLM ও প্রোডাকশন মডেল সার্ভিং",
      "ক্লাউড AI আর্কিটেকচার (AWS)",
      "LLMOps: CI/CD ও মনিটরিং",
    ],
    capstone: "Design and deploy a complete AI infrastructure stack — from bare metal to production LLM serving with monitoring.",
    bengaliCapstone: "বেয়ার মেটাল থেকে মনিটরিং সহ প্রোডাকশন LLM সার্ভিং পর্যন্ত একটি সম্পূর্ণ AI ইনফ্রাস্ট্রাকচার স্ট্যাক ডিজাইন ও ডেপ্লয় করুন।",
    status: "upcoming",
  },
];

// ─── Automation Products ─────────────────────────────────────────────────────

export interface AutomationProduct {
  id: string;
  title: string;
  bengaliTitle: string;
  slug: string;
  category: string;
  bengaliCategory: string;
  description: string;
  bengaliDescription: string;
  techStack: string[];
  features: string[];
  bengaliFeatures: string[];
  price: string;
  priceNote: string;
  bengaliPriceNote: string;
  status: "available" | "upcoming" | "preview";
}

export const automationProducts: AutomationProduct[] = [
  {
    id: "ai-email-triage",
    title: "AI Email Triage Workflow",
    bengaliTitle: "AI ইমেইল ট্রিয়াজ ওয়ার্কফ্লো",
    slug: "ai-email-triage-workflow",
    category: "Business Automation",
    bengaliCategory: "বিজনেস অটোমেশন",
    description:
      "An n8n workflow pack that automatically reads incoming emails, classifies intent using an LLM, routes to the right team, and drafts replies for review.",
    bengaliDescription:
      "একটি n8n ওয়ার্কফ্লো প্যাক যা স্বয়ংক্রিয়ভাবে ইনকামিং ইমেইল পড়ে, LLM ব্যবহার করে উদ্দেশ্য শ্রেণীবদ্ধ করে, সঠিক টিমে রুট করে এবং রিভিউর জন্য উত্তর তৈরি করে।",
    techStack: ["n8n", "OpenAI", "Gmail / IMAP"],
    features: [
      "Intent classification (support, sales, spam, general)",
      "Priority scoring based on content",
      "Auto-routing to team channels",
      "LLM-generated draft replies",
      "Full audit trail",
    ],
    bengaliFeatures: [
      "উদ্দেশ্য শ্রেণীবিভাগ (সাপোর্ট, বিক্রয়, স্প্যাম, সাধারণ)",
      "কন্টেন্টের উপর ভিত্তি করে অগ্রাধিকার স্কোরিং",
      "টিম চ্যানেলে অটো-রাউটিং",
      "LLM-জেনারেটেড ড্রাফট উত্তর",
      "সম্পূর্ণ অডিট ট্রেইল",
    ],
    price: "Coming Soon",
    priceNote: "Secure digital delivery — download after purchase",
    bengaliPriceNote: "নিরাপদ ডিজিটাল ডেলিভারি — ক্রয়ের পরে ডাউনলোড করুন",
    status: "preview",
  },
  {
    id: "ai-research-agent",
    title: "AI Research Agent Template",
    bengaliTitle: "AI রিসার্চ এজেন্ট টেমপ্লেট",
    slug: "ai-research-agent-template",
    category: "AI Agent Templates",
    bengaliCategory: "AI এজেন্ট টেমপ্লেট",
    description:
      "A LangGraph-based research agent that searches the web, retrieves documents, synthesizes findings, and produces structured research reports with citations.",
    bengaliDescription:
      "একটি LangGraph-ভিত্তিক রিসার্চ এজেন্ট যা ওয়েব সার্চ করে, ডকুমেন্ট রিট্রিভ করে, ফলাফল সংশ্লেষ করে এবং উদ্ধৃতি সহ কাঠামোবদ্ধ রিসার্চ রিপোর্ট তৈরি করে।",
    techStack: ["LangGraph", "Python", "OpenAI / Anthropic"],
    features: [
      "Multi-step web research with source validation",
      "Automatic document retrieval and reading",
      "Structured synthesis with citations",
      "Configurable research depth and breadth",
      "Export to Markdown, JSON, PDF",
    ],
    bengaliFeatures: [
      "সোর্স ভ্যালিডেশন সহ মাল্টি-স্টেপ ওয়েব রিসার্চ",
      "স্বয়ংক্রিয় ডকুমেন্ট রিট্রিভাল ও রিডিং",
      "উদ্ধৃতি সহ কাঠামোবদ্ধ সংশ্লেষণ",
      "কনফিগারযোগ্য রিসার্চ গভীরতা ও প্রশস্ততা",
      "Markdown, JSON, PDF-এ এক্সপোর্ট",
    ],
    price: "Coming Soon",
    priceNote: "Includes installation guide, documentation, and example notebooks",
    bengaliPriceNote: "ইনস্টলেশন গাইড, ডকুমেন্টেশন এবং উদাহরণ নোটবুক সহ",
    status: "preview",
  },
  {
    id: "mcp-server-starter",
    title: "MCP Server Starter Kit",
    bengaliTitle: "MCP সার্ভার স্টার্টার কিট",
    slug: "mcp-server-starter-kit",
    category: "MCP & Integration",
    bengaliCategory: "MCP ও ইন্টিগ্রেশন",
    description:
      "A production-ready MCP server template for exposing your tools and data to AI agents. Includes auth, error handling, logging, and example tool implementations.",
    bengaliDescription:
      "আপনার টুল ও ডেটা AI এজেন্টের কাছে এক্সপোজ করার জন্য একটি প্রোডাকশন-রেডি MCP সার্ভার টেমপ্লেট। Auth, ত্রুটি পরিচালনা, লগিং এবং উদাহরণ টুল বাস্তবায়ন সহ।",
    techStack: ["Python", "MCP SDK", "FastAPI"],
    features: [
      "Full MCP protocol implementation",
      "Tool, resource, and prompt primitives",
      "API key authentication",
      "Structured logging and error handling",
      "Docker deployment configuration",
    ],
    bengaliFeatures: [
      "সম্পূর্ণ MCP প্রোটোকল বাস্তবায়ন",
      "টুল, রিসোর্স এবং প্রম্পট প্রিমিটিভস",
      "API কী অথেন্টিকেশন",
      "স্ট্রাকচার্ড লগিং ও ত্রুটি পরিচালনা",
      "Docker ডেপ্লয়মেন্ট কনফিগারেশন",
    ],
    price: "Coming Soon",
    priceNote: "Full source code with documentation and deployment guide",
    bengaliPriceNote: "ডকুমেন্টেশন ও ডেপ্লয়মেন্ট গাইড সহ সম্পূর্ণ সোর্স কোড",
    status: "preview",
  },
  {
    id: "langgraph-starter",
    title: "LangGraph Agent Starter Kit",
    bengaliTitle: "LangGraph এজেন্ট স্টার্টার কিট",
    slug: "langgraph-agent-starter-kit",
    category: "AI Agent Templates",
    bengaliCategory: "AI এজেন্ট টেমপ্লেট",
    description:
      "A production-structured LangGraph project template with state management, tool integration, human checkpoints, streaming, and observability wired in from day one.",
    bengaliDescription:
      "স্টেট ম্যানেজমেন্ট, টুল ইন্টিগ্রেশন, হিউম্যান চেকপয়েন্ট, স্ট্রিমিং এবং অবজার্ভেবিলিটি সহ একটি প্রোডাকশন-স্ট্রাকচার্ড LangGraph প্রজেক্ট টেমপ্লেট।",
    techStack: ["LangGraph", "Python", "LangSmith"],
    features: [
      "Pre-wired graph architecture",
      "SQLite + Postgres checkpointer options",
      "Human-in-the-loop interrupt pattern",
      "Streaming with real-time output",
      "LangSmith tracing integration",
    ],
    bengaliFeatures: [
      "প্রি-ওয়্যার্ড গ্রাফ আর্কিটেকচার",
      "SQLite + Postgres চেকপয়েন্টার অপশন",
      "Human-in-the-loop ইন্টারাপ্ট প্যাটার্ন",
      "রিয়েল-টাইম আউটপুট সহ স্ট্রিমিং",
      "LangSmith ট্রেসিং ইন্টিগ্রেশন",
    ],
    price: "Coming Soon",
    priceNote: "Full project template with README and worked examples",
    bengaliPriceNote: "README ও কাজের উদাহরণ সহ সম্পূর্ণ প্রজেক্ট টেমপ্লেট",
    status: "preview",
  },
];

// ─── Digital Products ────────────────────────────────────────────────────────

export interface DigitalProduct {
  id: string;
  title: string;
  bengaliTitle: string;
  slug: string;
  category: string;
  bengaliCategory: string;
  description: string;
  bengaliDescription: string;
  audience: string;
  bengaliAudience: string;
  highlights: string[];
  bengaliHighlights: string[];
  price: string;
  status: "available" | "upcoming" | "preview";
  format: string;
}

export const digitalProducts: DigitalProduct[] = [
  {
    id: "ai-engineering-guide",
    title: "AI Engineering Field Guide",
    bengaliTitle: "AI ইঞ্জিনিয়ারিং ফিল্ড গাইড",
    slug: "ai-engineering-field-guide",
    category: "Technical Guide",
    bengaliCategory: "টেকনিক্যাল গাইড",
    description:
      "A practical reference for AI engineers — covers agents, RAG, LLM APIs, evaluation, deployment, and production patterns in one structured guide.",
    bengaliDescription:
      "AI ইঞ্জিনিয়ারদের জন্য একটি ব্যবহারিক রেফারেন্স — একটি কাঠামোবদ্ধ গাইডে এজেন্ট, RAG, LLM API, মূল্যায়ন, ডেপ্লয়মেন্ট এবং প্রোডাকশন প্যাটার্ন কভার করে।",
    audience: "AI engineers and developers building production LLM applications",
    bengaliAudience: "প্রোডাকশন LLM অ্যাপ্লিকেশন তৈরিকারী AI ইঞ্জিনিয়ার ও ডেভেলপাররা",
    highlights: [
      "Covers agents, RAG, tools, and deployment",
      "Production patterns with code examples",
      "Framework-agnostic principles",
      "Updated for 2025 AI ecosystem",
    ],
    bengaliHighlights: [
      "এজেন্ট, RAG, টুলস এবং ডেপ্লয়মেন্ট কভার করে",
      "কোড উদাহরণ সহ প্রোডাকশন প্যাটার্ন",
      "ফ্রেমওয়ার্ক-অজ্ঞেয়বাদী নীতিমালা",
      "2025 AI ইকোসিস্টেমের জন্য আপডেট করা",
    ],
    price: "Coming Soon",
    status: "preview",
    format: "PDF + Markdown",
  },
  {
    id: "prompt-library",
    title: "Production Prompt Library",
    bengaliTitle: "প্রোডাকশন প্রম্পট লাইব্রেরি",
    slug: "production-prompt-library",
    category: "Prompt Templates",
    bengaliCategory: "প্রম্পট টেমপ্লেট",
    description:
      "200+ tested, structured prompts for common AI engineering tasks — data extraction, summarization, classification, code generation, evaluation, and more.",
    bengaliDescription:
      "সাধারণ AI ইঞ্জিনিয়ারিং টাস্কের জন্য 200+ পরীক্ষিত, কাঠামোবদ্ধ প্রম্পট — ডেটা এক্সট্রাকশন, সারসংক্ষেপ, শ্রেণীবিভাগ, কোড জেনারেশন, মূল্যায়ন এবং আরও অনেক কিছু।",
    audience: "Developers and teams integrating LLMs into products",
    bengaliAudience: "পণ্যে LLM ইন্টিগ্রেট করা ডেভেলপার ও টিমসমূহ",
    highlights: [
      "200+ prompts across 15 categories",
      "JSON schema versions for structured output",
      "Chain-of-thought and ReAct variants",
      "Copy-paste ready with inline notes",
    ],
    bengaliHighlights: [
      "১৫টি ক্যাটাগরিতে ২০০+ প্রম্পট",
      "স্ট্রাকচার্ড আউটপুটের জন্য JSON স্কিমা সংস্করণ",
      "চেইন-অফ-থট ও ReAct ভেরিয়েন্ট",
      "ইনলাইন নোট সহ কপি-পেস্ট রেডি",
    ],
    price: "Coming Soon",
    status: "preview",
    format: "Markdown + JSON",
  },
  {
    id: "rag-blueprint",
    title: "RAG System Blueprint",
    bengaliTitle: "RAG সিস্টেম ব্লুপ্রিন্ট",
    slug: "rag-system-blueprint",
    category: "Architecture Guide",
    bengaliCategory: "আর্কিটেকচার গাইড",
    description:
      "A complete architecture guide for production RAG systems — vector databases, chunking strategies, hybrid search, evaluation, and monitoring setup.",
    bengaliDescription:
      "প্রোডাকশন RAG সিস্টেমের জন্য একটি সম্পূর্ণ আর্কিটেকচার গাইড — ভেক্টর ডেটাবেস, চাংকিং কৌশল, হাইব্রিড সার্চ, মূল্যায়ন এবং মনিটরিং সেটআপ।",
    audience: "Engineers building enterprise knowledge systems and document AI",
    bengaliAudience: "এন্টারপ্রাইজ নলেজ সিস্টেম ও ডকুমেন্ট AI তৈরিকারী ইঞ্জিনিয়ারসমূহ",
    highlights: [
      "Decision framework for every architectural choice",
      "Benchmarked comparisons of common stacks",
      "Evaluation templates with RAGAS setup",
      "Production monitoring checklist",
    ],
    bengaliHighlights: [
      "প্রতিটি আর্কিটেকচারাল পছন্দের জন্য সিদ্ধান্ত ফ্রেমওয়ার্ক",
      "সাধারণ স্ট্যাকের বেঞ্চমার্কড তুলনা",
      "RAGAS সেটআপ সহ মূল্যায়ন টেমপ্লেট",
      "প্রোডাকশন মনিটরিং চেকলিস্ট",
    ],
    price: "Coming Soon",
    status: "preview",
    format: "PDF + Notion template",
  },
];

// ─── Why HijiBusy ────────────────────────────────────────────────────────────

export const whyHijiBusy = [
  {
    id: "engineering-depth",
    title: "Engineering depth, not tool tutorials",
    bengaliTitle: "ইঞ্জিনিয়ারিং গভীরতা, টুল টিউটোরিয়াল নয়",
    description:
      "Courses are built around transferable engineering principles. You build real systems, not follow demos — so your skills work across any framework or model.",
    bengaliDescription:
      "কোর্সগুলো হস্তান্তরযোগ্য ইঞ্জিনিয়ারিং নীতির উপর তৈরি। আপনি বাস্তব সিস্টেম তৈরি করেন, ডেমো অনুসরণ করেন না — তাই আপনার দক্ষতা যেকোনো ফ্রেমওয়ার্ক বা মডেলে কাজ করে।",
    icon: "Layers",
  },
  {
    id: "production-first",
    title: "Production first, always",
    bengaliTitle: "প্রোডাকশন প্রথম, সবসময়",
    description:
      "Every course covers deployment, error handling, monitoring, and security — because building something that runs in a notebook is not the same as running it reliably at scale.",
    bengaliDescription:
      "প্রতিটি কোর্স ডেপ্লয়মেন্ট, ত্রুটি পরিচালনা, মনিটরিং এবং সিকিউরিটি কভার করে — কারণ নোটবুকে চলে এমন কিছু তৈরি করা স্কেলে নির্ভরযোগ্যভাবে চালানোর মতো নয়।",
    icon: "Rocket",
  },
  {
    id: "current-curriculum",
    title: "Current curriculum",
    bengaliTitle: "আপ-টু-ডেট পাঠ্যক্রম",
    description:
      "AI moves fast. Courses cover the frameworks and patterns that matter today — LangGraph, OpenAI Agents SDK, MCP, Strands, vLLM, and the ecosystem around them.",
    bengaliDescription:
      "AI দ্রুত এগিয়ে চলে। কোর্সগুলো আজ যে ফ্রেমওয়ার্ক ও প্যাটার্ন গুরুত্বপূর্ণ সেগুলো কভার করে — LangGraph, OpenAI Agents SDK, MCP, Strands, vLLM।",
    icon: "Zap",
  },
  {
    id: "accessible-globally",
    title: "Globally accessible",
    bengaliTitle: "বৈশ্বিকভাবে অ্যাক্সেসযোগ্য",
    description:
      "Built in Bangladesh, designed for the world. Full bilingual English and Bengali support — so you learn in the language that works best for you.",
    bengaliDescription:
      "বাংলাদেশে তৈরি, বিশ্বের জন্য ডিজাইন করা। সম্পূর্ণ দ্বিভাষিক ইংরেজি ও বাংলা সমর্থন — তাই আপনি আপনার জন্য সবচেয়ে ভালো ভাষায় শিখুন।",
    icon: "Globe",
  },
];
