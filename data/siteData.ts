export interface ServiceItem {
  id: string;
  title: string;
  bengaliTitle?: string;
  description: string;
  bengaliDescription?: string;
  icon: string;
  link: string;
  highlights: string[];
  bengaliHighlights?: string[];
  ctaLabel?: string;
  bengaliCtaLabel?: string;
}

export interface TrainingCourse {
  id: string;
  title: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels" | "Beginner to Intermediate";
  duration: string;
  mode: "Hands-on Workshop" | "Classroom & Lab" | "Bootcamp";
  description: string;
  curriculum: string[];
  featured: boolean;
  bengaliName?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: "Computers & Laptops" | "Accessories & Peripherals" | "Networking & Server" | "Tools & Components";
  spec: string;
  badge?: string;
  inStock: boolean;
  imagePlaceholder: string;
}

export const siteConfig = {
  name: "HijiBusy",
  bengaliName: "হিজিবিজি",
  legalName: "HijiBusy Business & Technology Center",
  descriptor: "Biz & Tech Center",
  // ── Brand Identity Guidelines Board (v2) ──────────────────────────
  // Primary tagline (board: Primary Logo / Email Signature)
  tagline: "Work Smarter, Grow Faster.",
  // Supporting slogan (kept for training/hero sections)
  slogan: "Learn · Build · Innovate",
  bengaliTagline: "স্মার্টভাবে কাজ করুন, দ্রুত বাড়ুন।",
  bengaliSlogan: "শিখুন · তৈরি করুন · উদ্ভাবন করুন",
  mission: "One destination for technology, food, education, and everyday needs — serving the community of Barishal and beyond.",
  heroHeadline: "Work Smarter, Grow Faster.",
  heroSlogan: "Learn · Build · Innovate",
  heroSubheadline: "Technology products, IT services, hands-on training, digital assistance, and fresh food — all under one roof at Barishal.",
  domain: "hijibusy.com.bd",
  url: "https://hijibusy.com.bd",
  phone: "+8801608567339",
  phoneDisplay: "+880 1608-567339",
  whatsappNumber: "8801608567339",
  whatsappLink: "https://wa.me/8801608567339?text=Hello%20HijiBusy%20Team%2C%20I%20would%20like%20to%20inquire%20about%20your%20services.",
  email: "contact@hijibusy.com.bd",
  locationDisplay: "Narayanpur Bazar Bus Stand, 1st Floor, Guthia, Wazirpur, Barishal — 8531",
  locationShort: "Wazirpur, Barishal — 8531",
  googleMapsQuery: "https://maps.app.goo.gl/iRAoM7YFov5197mEA",
  workingHours: "Saturday – Thursday: 9:00 AM – 9:00 PM | Friday: 3:00 PM – 9:00 PM",
};

export const businessCategories: ServiceItem[] = [
  {
    id: "store",
    title: "Computer & Technology Store",
    bengaliTitle: "কম্পিউটার ও প্রযুক্তি স্টোর",
    description: "Mobile phones, laptops, desktops, components, networking gear, accessories and maker electronics — all with verified reliability.",
    bengaliDescription: "মোবাইল ফোন, ল্যাপটপ, ডেস্কটপ, কম্পোনেন্ট, নেটওয়ার্কিং সরঞ্জাম ও ইলেকট্রনিক্স — সব যাচাইকৃত নির্ভরযোগ্যতা সহ।",
    icon: "ShoppingBag",
    link: "/products",
    ctaLabel: "Browse Products",
    bengaliCtaLabel: "পণ্য দেখুন",
    highlights: [
      "Mobile phones, smartphones & accessories",
      "Brand-new laptops, custom-built desktops & components",
      "Peripherals, keyboards, mice, monitors & audio",
      "Network switches, routers & structured cabling",
      "Electronic components, dev boards & diagnostic tools"
    ],
    bengaliHighlights: [
      "মোবাইল ফোন, স্মার্টফোন ও আনুষাঙ্গিক",
      "নতুন ল্যাপটপ, কাস্টম ডেস্কটপ ও কম্পোনেন্ট",
      "কীবোর্ড, মাউস, মনিটর ও অডিও পেরিফেরাল",
      "নেটওয়ার্ক সুইচ, রাউটার ও স্ট্রাকচার্ড ক্যাবলিং",
      "ইলেকট্রনিক কম্পোনেন্ট, ডেভ বোর্ড ও ডায়াগনস্টিক টুলস"
    ]
  },
  {
    id: "service",
    title: "Sales & Service Center",
    bengaliTitle: "সেলস ও সার্ভিস সেন্টার",
    description: "Professional hardware troubleshooting, precision diagnostics, chip-level laptop repair, and network support.",
    bengaliDescription: "পেশাদার হার্ডওয়্যার ট্রাবলশুটিং, নির্ভুল ডায়াগনস্টিক, চিপ-লেভেল ল্যাপটপ মেরামত এবং নেটওয়ার্ক সাপোর্ট।",
    icon: "Wrench",
    link: "/services",
    ctaLabel: "Book a Repair",
    bengaliCtaLabel: "মেরামত বুক করুন",
    highlights: [
      "Laptop display, motherboard & battery repairs",
      "Desktop cleaning, thermal repasting & upgrades",
      "OS setup, licensed software installation & antivirus",
      "Local Area Network (LAN) & Wi-Fi deployment",
      "Printer servicing, ink refills & hardware maintenance"
    ],
    bengaliHighlights: [
      "ল্যাপটপ ডিসপ্লে, মাদারবোর্ড ও ব্যাটারি মেরামত",
      "ডেস্কটপ ক্লিনিং, থার্মাল রিপেস্টিং ও আপগ্রেড",
      "অপারেটিং সিস্টেম, লাইসেন্সড সফটওয়্যার ও অ্যান্টিভাইরাস",
      "লোকাল এরিয়া নেটওয়ার্ক (LAN) ও Wi-Fi সেটআপ",
      "প্রিন্টার সার্ভিসিং, কার্ট্রিজ রিফিল ও রক্ষণাবেক্ষণ"
    ]
  },
  {
    id: "training",
    title: "Training & Technology Center",
    bengaliTitle: "ট্রেনিং ও প্রযুক্তি কেন্দ্র",
    description: "Hands-on, project-based education in modern computing, AI, Cloud, Linux, DevOps, and foundational IT skills.",
    bengaliDescription: "আধুনিক কম্পিউটিং, AI, ক্লাউড, লিনাক্স, DevOps এবং মৌলিক আইটি দক্ষতায় হাতে-কলমে প্রজেক্ট-ভিত্তিক শিক্ষা।",
    icon: "GraduationCap",
    link: "/training",
    ctaLabel: "View Courses",
    bengaliCtaLabel: "কোর্স দেখুন",
    highlights: [
      "Artificial Intelligence & Generative AI workflows",
      "Cloud Infrastructure & AWS cloud engineering",
      "Linux terminal mastery, Bash & DevOps fundamentals",
      "Computer literacy, Office suite & internet security",
      "Small-batch practical workshops with real machines"
    ],
    bengaliHighlights: [
      "আর্টিফিশিয়াল ইন্টেলিজেন্স ও জেনারেটিভ AI",
      "ক্লাউড ইনফ্রাস্ট্রাকচার ও AWS ক্লাউড ইঞ্জিনিয়ারিং",
      "লিনাক্স টার্মিনাল, Bash ও DevOps ফান্ডামেন্টালস",
      "কম্পিউটার লিটারেসি, অফিস স্যুট ও ইন্টারনেট নিরাপত্তা",
      "ছোট ব্যাচে বাস্তব মেশিনে হাতে-কলমে ওয়ার্কশপ"
    ]
  },
  {
    id: "digital",
    title: "Digital Services & Assistance",
    bengaliTitle: "ডিজিটাল সার্ভিস ও সহায়তা",
    description: "Convenient online application assistance, official document drafting, precision scanning, and tech consultations.",
    bengaliDescription: "সহজ অনলাইন আবেদন সহায়তা, সরকারি ডকুমেন্ট রচনা, নির্ভুল স্ক্যানিং এবং প্রযুক্তি পরামর্শ।",
    icon: "Globe",
    link: "/digital-services",
    ctaLabel: "Get Assistance",
    bengaliCtaLabel: "সহায়তা নিন",
    highlights: [
      "Govt portal applications, passport & university registrations",
      "Professional CV, document design & print-ready formatting",
      "High-speed color printing, photocopying & doc digitization",
      "Passport-size photo capture & laboratory photo print",
      "One-on-one digital assistance & personalized IT guidance"
    ],
    bengaliHighlights: [
      "সরকারি পোর্টাল আবেদন, পাসপোর্ট ও বিশ্ববিদ্যালয় ভর্তি",
      "পেশাদার সিভি, ডকুমেন্ট ডিজাইন ও প্রিন্ট ফরম্যাটিং",
      "হাই-স্পিড কালার প্রিন্টিং, ফটোকপি ও ডকুমেন্ট ডিজিটাইজেশন",
      "পাসপোর্ট সাইজ ফটো তোলা ও ফটো প্রিন্ট",
      "ব্যক্তিগত ডিজিটাল সহায়তা ও আইটি পরামর্শ"
    ]
  },
  {
    id: "food",
    title: "Fresh & Frozen Food (Coming Soon)",
    bengaliTitle: "তাজা ও হিমায়িত খাদ্য (শীঘ্রই)",
    description: "Affordable frozen beef, mutton, prawn, Hilsha and fresh fish — distributed locally to support low-income families and CSR initiatives.",
    icon: "ShoppingCart",
    link: "/products",
    ctaLabel: "Learn More",
    bengaliCtaLabel: "আরও জানুন",
    bengaliDescription: "সাশ্রয়ী মূল্যে হিমায়িত গরু, খাসি, চিংড়ি, ইলিশ ও তাজা মাছ — স্থানীয় নিম্ন-আয়ের পরিবার ও সিএসআর কার্যক্রমে সহায়তার জন্য বিতরণ।",
    highlights: [
      "Frozen beef & mutton at fair community prices",
      "Fresh Hilsha, prawn & seasonal fish supply",
      "Affordable distribution for low-income households",
      "CSR-driven local food security initiatives",
      "Direct from trusted local suppliers — no middlemen"
    ],
    bengaliHighlights: [
      "ন্যায্য মূল্যে হিমায়িত গরু ও খাসির মাংস",
      "তাজা ইলিশ, চিংড়ি ও মৌসুমি মাছ সরবরাহ",
      "নিম্ন-আয়ের পরিবারের জন্য সাশ্রয়ী বিতরণ",
      "স্থানীয় খাদ্য নিরাপত্তায় সিএসআর উদ্যোগ",
      "বিশ্বস্ত স্থানীয় সরবরাহকারী থেকে সরাসরি"
    ]
  },
  {
    id: "oil",
    title: "HijiBusy Oil Brand (Upcoming)",
    bengaliTitle: "হিজিবিজি অয়েল ব্র্যান্ড (আসছে)",
    description: "An upcoming HijiBusy-branded cooking oil line, produced and distributed locally for quality, affordability and community trust.",
    icon: "Droplets",
    link: "/products",
    ctaLabel: "Stay Tuned",
    bengaliCtaLabel: "আপডেট পান",
    bengaliDescription: "আসন্ন হিজিবিজি ব্র্যান্ডের রান্নার তেল — মান, সাশ্রয়ী মূল্য ও সমাজের আস্থার জন্য স্থানীয়ভাবে উৎপাদিত ও বিতরণকৃত।",
    highlights: [
      "HijiBusy-branded edible cooking oil",
      "Locally produced & quality-tested",
      "Affordable pricing for everyday households",
      "Community distribution network across Barishal",
      "Supporting local agriculture and supply chains"
    ],
    bengaliHighlights: [
      "হিজিবিজি ব্র্যান্ডের ভোজ্য রান্নার তেল",
      "স্থানীয়ভাবে উৎপাদিত ও মানসম্পন্ন",
      "দৈনন্দিন পরিবারের জন্য সাশ্রয়ী মূল্য",
      "বরিশাল জুড়ে সামাজিক বিতরণ নেটওয়ার্ক",
      "স্থানীয় কৃষি ও সাপ্লাই চেইন সহায়তা"
    ]
  }
];

export const whyChooseHijiBusy = [
  {
    id: "all-in-one",
    title: "One Destination — Technology, Food & Services",
    description: "From laptops and AI courses to fresh fish and cooking oil, HijiBusy is building an everything store for the Barishal community — tech, training, food, and daily needs under one brand.",
    icon: "Layers"
  },
  {
    id: "practical-learning",
    title: "Practical, Skill-Oriented Learning",
    description: "We don't teach dry theory from slides. Our students work directly on real servers, cloud consoles, hardware rigs, and AI pipelines to gain marketable job-ready skills.",
    icon: "Cpu"
  },
  {
    id: "accessible-solutions",
    title: "Affordable & Fair Pricing for Everyone",
    description: "Transparent pricing with no hidden charges — whether for a student laptop, a laptop repair, a cooking oil bottle, or a training course. We serve every budget with the same respect.",
    icon: "ShieldCheck"
  },
  {
    id: "personalized-support",
    title: "Personalized Customer Support",
    description: "Every problem receives dedicated attention. Our technicians and instructors take time to explain diagnoses, options, and best practices in plain language.",
    icon: "HeartHandshake"
  },
  {
    id: "community-focused",
    title: "Community-Focused Approach",
    description: "Rooted in Bangladesh, empowering local youths, entrepreneurs, and families with the digital literacy and tech capabilities needed for modern livelihoods.",
    icon: "Users"
  }
];

export const featuredCourses: TrainingCourse[] = [
  {
    id: "computer-fundamentals",
    title: "Computer & Digital Literacy",
    bengaliName: "কম্পিউটার ও ডিজিটাল লিটারেসি",
    category: "Start Here — For Every Student",
    level: "Beginner",
    duration: "4 Weeks",
    mode: "Hands-on Workshop",
    description: "Built for SSC/HSC students and local job seekers in Barishal. Learn to use a computer confidently — typing, Office, internet, email, and phone use in a professional way. The first step to every digital career.",
    curriculum: [
      "Typing, file management & Windows navigation",
      "MS Word, Excel & PowerPoint for real tasks",
      "Safe internet, email & Google Workspace basics",
      "Smartphone productivity & mobile data safety",
      "Job application, CV formatting & digital forms"
    ],
    featured: true
  },
  {
    id: "freelancing-global",
    title: "Freelancing & Remote Work Skills",
    bengaliName: "ফ্রিল্যান্সিং ও রিমোট কাজের দক্ষতা",
    category: "Earn Globally — From Barishal",
    level: "Beginner to Intermediate",
    duration: "6 Weeks (Hands-on)",
    mode: "Hands-on Workshop",
    description: "For college students and local youth who want to earn in USD from home. Master Fiverr, Upwork, graphic design, copywriting, and data entry — global income without leaving your city.",
    curriculum: [
      "Setting up professional Fiverr & Upwork profiles",
      "Graphic design basics with Canva & Photoshop",
      "Copywriting, content writing & SEO fundamentals",
      "Data entry, lead generation & virtual assistant tasks",
      "Payment methods: Payoneer, bKash & bank transfers"
    ],
    featured: true
  },
  {
    id: "ai-genai",
    title: "Artificial Intelligence & Generative AI",
    bengaliName: "আর্টিফিশিয়াল ইন্টেলিজেন্স ও জেনারেটিভ এআই",
    category: "Future Skills — Global Demand",
    level: "Beginner to Intermediate",
    duration: "6 Weeks (Hands-on)",
    mode: "Hands-on Workshop",
    description: "Learn to use AI tools that companies worldwide pay for today. Prompt engineering, ChatGPT automation, AI image generation, and simple AI workflows — skills that work from anywhere on earth.",
    curriculum: [
      "ChatGPT, Gemini & Claude — practical daily use",
      "Prompt engineering for writing, coding & data tasks",
      "AI image generation: Midjourney, DALL-E, Stable Diffusion",
      "Automating repetitive work with AI tools",
      "Capstone: build a personal AI-powered business tool"
    ],
    featured: true
  },
  {
    id: "cloud-aws",
    title: "Cloud Computing & AWS Fundamentals",
    bengaliName: "ক্লাউড কম্পিউটিং ও AWS",
    category: "High-Value Tech Career",
    level: "Intermediate",
    duration: "8 Weeks (Lab-Based)",
    mode: "Classroom & Lab",
    description: "One of the most in-demand skills globally. Deploy real servers, manage databases, and build cloud applications on AWS — the same platform used by Netflix, Airbnb, and thousands of startups hiring right now.",
    curriculum: [
      "Cloud concepts & AWS Free Tier hands-on setup",
      "EC2 servers, S3 storage & IAM permissions",
      "Host a live website on AWS — by Week 3",
      "RDS database, monitoring & cost control",
      "AWS Cloud Practitioner certification prep"
    ],
    featured: true
  }
];
export const featuredProducts: ProductItem[] = [
  {
    id: "prod-1",
    name: "UltraBook Pro Business Laptop (Intel Core i5 / 16GB / 512GB NVMe)",
    category: "Computers & Laptops",
    spec: "14.0\" FHD IPS, Backlit Keyboard, All-Day Battery, Windows 11 Pro",
    badge: "Popular for Work & Study",
    inStock: true,
    imagePlaceholder: "laptop"
  },
  {
    id: "prod-2",
    name: "Custom Productivity Workstation Desktop (Core i7 / 32GB / RTX)",
    category: "Computers & Laptops",
    spec: "Tower Chassis, Liquid Cooled, Ultra-quiet 650W Bronze PSU, Dual Monitor Ready",
    badge: "Built for Creators & Coders",
    inStock: true,
    imagePlaceholder: "desktop"
  },
  {
    id: "prod-3",
    name: "Gigabit Dual-Band Wi-Fi 6 Router with Beamforming",
    category: "Networking & Server",
    spec: "1800 Mbps, 4 High-Gain Antennas, OFDMA + MU-MIMO, WPA3 Security",
    badge: "High Reliability",
    inStock: true,
    imagePlaceholder: "router"
  },
  {
    id: "prod-4",
    name: "Ergonomic Mechanical Keyboard & Precision Optical Mouse Combo",
    category: "Accessories & Peripherals",
    spec: "Tactile Brown Switches, Type-C Detachable Cable, 3200 DPI Ergonomic Mouse",
    badge: "Typing Comfort",
    inStock: true,
    imagePlaceholder: "keyboard"
  },
  {
    id: "prod-5",
    name: "8-Port Gigabit Unmanaged Network Switch (Metal Housing)",
    category: "Networking & Server",
    spec: "Full Duplex 10/100/1000Mbps, Plug & Play, Energy Efficient Ethernet",
    badge: "Office Essential",
    inStock: true,
    imagePlaceholder: "switch"
  },
  {
    id: "prod-6",
    name: "Professional Electronics Repair Tool Kit (64-in-1 Precision)",
    category: "Tools & Components",
    spec: "Magnetic S2 Steel Bits, Anti-Static ESD Tweezers, Pry Bars, Suction Cup",
    badge: "Technician Choice",
    inStock: true,
    imagePlaceholder: "tools"
  }
];

export const navigationLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Products", href: "/products" },
  { name: "Services", href: "/services" },
  { name: "Training", href: "/training" },
  { name: "Digital Services", href: "/digital-services" },
  { name: "Contact", href: "/contact" },
];

// ─────────────────────────────────────────────────────────────────────────────
// SERVICE DETAIL DATA  (used by app/services/page.tsx)
// ─────────────────────────────────────────────────────────────────────────────

export interface ServiceDetail {
  id: string;
  title: string;
  bengaliTitle: string;
  icon: string;
  description: string;
  capabilities: string[];
  turnaround: string;
}

export const servicesList: ServiceDetail[] = [
  {
    id: "laptop-repair",
    title: "Computer & Laptop Servicing",
    bengaliTitle: "কম্পিউটার ও ল্যাপটপ সার্ভিসিং",
    icon: "laptop",
    description: "Comprehensive chip-level motherboards, display hinge repairs, broken screen replacements, thermal servicing, and keyboard repairs for all major laptop brands.",
    capabilities: [
      "Chip-level motherboard repair & short-circuit fixing",
      "Screen / LCD replacement (FHD, IPS, OLED)",
      "Battery replacement & charging port DC-jack fixes",
      "Broken hinge re-fabrication & body overhaul",
      "Full internal dust cleaning & thermal paste re-application",
    ],
    turnaround: "Same-Day to 48 Hours",
  },
  {
    id: "mobile-repair",
    title: "Mobile Device Servicing",
    bengaliTitle: "মোবাইল ডিভাইস সার্ভিসিং",
    icon: "smartphone",
    description: "Expert diagnostics and repairs for smartphones and tablets. Screen replacements, battery swaps, audio issues, and water damage recovery.",
    capabilities: [
      "Original display and touch-digitizer replacement",
      "High-capacity battery replacements with health warranty",
      "Charging port, speaker, mic & camera module repairs",
      "OS boot-loop recovery, software flashing & unlocking",
      "Micro-soldering & logic board troubleshooting",
    ],
    turnaround: "2 to 24 Hours",
  },
  {
    id: "hardware-troubleshoot",
    title: "Hardware Troubleshooting & Upgrades",
    bengaliTitle: "হার্ডওয়্যার সমস্যা সমাধান ও আপগ্রেড",
    icon: "cpu",
    description: "System slowing down? We diagnose bottleneck components and provide certified SSD speed upgrades, RAM expansions, power supply replacements, and GPU installations.",
    capabilities: [
      "HDD to ultra-fast NVMe/SATA SSD migration with zero data loss",
      "RAM capacity & dual-channel speed upgrades",
      "Power Supply (PSU) testing & replacement",
      "BIOS chip flashing & CMOS battery replacement",
      "Custom PC assembly & cable management",
    ],
    turnaround: "Same-Day Service",
  },
  {
    id: "software-config",
    title: "Software Installation & Configuration",
    bengaliTitle: "সফটওয়্যার ইনস্টলেশন ও কনফিগারেশন",
    icon: "terminal",
    description: "Clean OS installations, driver optimization, software configurations, data recovery, malware removal, and essential productivity suites.",
    capabilities: [
      "Genuine Windows 10/11 & Linux distributions setup",
      "Virus, spyware, adware & ransomware deep removal",
      "Accidentally formatted partition data recovery",
      "Accounting, engineering & graphics suite installation",
      "Automated system backup & cloud synchronization setup",
    ],
    turnaround: "1 to 3 Hours",
  },
  {
    id: "networking-it",
    title: "Networking & IT Support",
    bengaliTitle: "নেটওয়ার্কিং ও আইটি সাপোর্ট",
    icon: "wifi",
    description: "Reliable internet and local network setups for homes, retail shops, coaching centers, and offices. Wi-Fi dead-zone elimination and secure firewall configs.",
    capabilities: [
      "Router, access point & range extender configuration",
      "Office LAN structured cabling & RJ45 termination",
      "Bandwidth management, QoS & guest Wi-Fi segregation",
      "Network Attached Storage (NAS) & file sharing setup",
      "On-site emergency network troubleshooting",
    ],
    turnaround: "On-Site Scheduled",
  },
  {
    id: "printer-support",
    title: "Printer & Peripheral Support",
    bengaliTitle: "প্রিন্টার ও পেরিফেরাল সার্ভিস",
    icon: "printer",
    description: "Keep your document workflow moving. Servicing for laser printers, ink-tank printers, scanners, barcode readers, and receipt printers.",
    capabilities: [
      "Ink-tank head cleaning, unclogging & pipe priming",
      "Laserjet toner refilling, drum & blade replacement",
      "Paper jam fixing & roller replacement",
      "Network printer sharing across multiple office computers",
      "Scanner & POS peripheral driver integration",
    ],
    turnaround: "Same-Day to 24 Hours",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// EXTENDED COURSE DATA  (used by app/training/page.tsx)
// ─────────────────────────────────────────────────────────────────────────────

export interface CourseExtended {
  id: string;
  title: string;
  bengaliTitle: string;
  category: string;
  level: string;
  duration: string;
  schedule: string;
  description: string;
  modules: string[];
  handsOnProject: string;
  prerequisites: string;
}

export const allCourses: CourseExtended[] = [
  {
    id: "ai-generative",
    title: "Artificial Intelligence & Generative AI Systems",
    bengaliTitle: "আর্টিফিশিয়াল ইন্টেলিজেন্স ও জেনারেটিভ এআই সিস্টেম",
    category: "AI & Innovation",
    level: "Beginner to Intermediate",
    duration: "6 Weeks (12 Sessions)",
    schedule: "Friday & Saturday Evenings",
    description: "Move beyond buzzwords. Master prompt engineering, retrieval-augmented generation (RAG), local LLM execution, and AI tools to build practical automated business workflows.",
    modules: [
      "Module 1: Foundations of Machine Learning & Neural Networks",
      "Module 2: LLM Architecture, Prompting Techniques & Context Windows",
      "Module 3: Generative Content, Image Synthesis & Multimodal Tools",
      "Module 4: Automating Document Analysis & Data Extraction with APIs",
      "Module 5: Building Autonomous Task Agents & Chatbots",
      "Module 6: Responsible AI, Prompt Security & Capstone Deployment",
    ],
    handsOnProject: "Build an end-to-end intelligent knowledge assistant for a business using open-source models.",
    prerequisites: "Basic computer familiarity and curiosity. No complex math required.",
  },
  {
    id: "cloud-aws",
    title: "Cloud Computing & AWS Cloud Engineering",
    bengaliTitle: "ক্লাউড কম্পিউটিং ও এডব্লিউএস ক্লাউড ইঞ্জিনিয়ারিং",
    category: "Cloud Infrastructure",
    level: "Intermediate",
    duration: "8 Weeks (16 Sessions)",
    schedule: "Two Evenings / Week",
    description: "Design, configure, and maintain scalable cloud architecture using Amazon Web Services. Hands-on experience with EC2, S3 storage, VPC networking, IAM security, and auto-scaling.",
    modules: [
      "Module 1: Virtualization, Data Centers & Cloud Value Proposition",
      "Module 2: Identity & Access Management (IAM) and Cloud Security",
      "Module 3: Compute at Scale — Amazon EC2 & Elastic Load Balancers",
      "Module 4: Object & Block Storage — S3, EBS & Cloud Backups",
      "Module 5: Virtual Private Cloud (VPC), Subnets, Route Tables & Gateways",
      "Module 6: Monitoring with CloudWatch, Cost Optimization & Exam Prep",
    ],
    handsOnProject: "Deploy a high-availability, load-balanced web application across multiple AWS availability zones.",
    prerequisites: "Basic networking fundamentals and comfort with web concepts.",
  },
  {
    id: "linux-devops",
    title: "Linux System Administration & DevOps Toolchain",
    bengaliTitle: "লিনাক্স সিস্টেম অ্যাডমিনিস্ট্রেশন ও ডেভঅপস",
    category: "DevOps & Systems",
    level: "Intermediate",
    duration: "8 Weeks (16 Sessions)",
    schedule: "Saturday & Sunday Evenings",
    description: "The backbone of the modern internet. Master the Linux terminal, user permissions, systemd services, bash automation, Docker containers, and CI/CD pipelines.",
    modules: [
      "Module 1: Linux Architecture, Directory Hierarchy & Essential CLI Tools",
      "Module 2: User Privileges, File Permissions (chmod/chown) & SSH Keys",
      "Module 3: Package Managers (APT/YUM), Systemd Services & Cron Jobs",
      "Module 4: Bash Shell Scripting & Server Automation Routines",
      "Module 5: Docker Fundamentals: Images, Containers & Dockerfiles",
      "Module 6: Git Collaborations & Basic GitHub Actions CI/CD Pipeline",
    ],
    handsOnProject: "Containerize and deploy a full-stack microservice using Docker with automated health checks.",
    prerequisites: "Familiarity with general operating systems. Willingness to learn the command line.",
  },
  {
    id: "networking-infra",
    title: "Networking & IT Infrastructure Fundamentals",
    bengaliTitle: "নেটওয়ার্কিং ও আইটি ইনফ্রাস্ট্রাকচার",
    category: "Networking & Hardware",
    level: "Beginner to Intermediate",
    duration: "6 Weeks (12 Sessions)",
    schedule: "Weekly Weekend Classes",
    description: "Understand how the physical and digital internet connects. Master the OSI model, TCP/IP, IPv4 subnetting, routers, managed switches, DNS, DHCP, and Wi-Fi security.",
    modules: [
      "Module 1: OSI 7-Layer Model & TCP/IP Protocol Suite",
      "Module 2: IPv4 Addressing, Subnetting & CIDR Calculation",
      "Module 3: Structured Cabling: UTP, STP, Crimping & Patch Panels",
      "Module 4: Switch Configurations, VLANs & Trunking",
      "Module 5: Routing Protocols, NAT, Firewalls & Port Forwarding",
      "Module 6: Network Troubleshooting with Wireshark & Ping/Traceroute",
    ],
    handsOnProject: "Build and patch a physical office network rack with dedicated VLANs and secure Wi-Fi access points.",
    prerequisites: "Open to anyone interested in computer hardware and network engineering.",
  },
  {
    id: "computer-literacy",
    title: "Practical Computer Fundamentals & Workplace IT",
    bengaliTitle: "কম্পিউটার ফান্ডামেন্টালস ও অফিস আইটি স্কিলস",
    category: "Core Foundations",
    level: "Beginner (All Ages)",
    duration: "4 Weeks (8 Sessions)",
    schedule: "Flexible Morning or Evening Slots",
    description: "The essential digital foundation for students, job applicants, and professionals. Learn efficient OS operation, Word document drafting, Excel analysis, safe browsing, and cloud storage.",
    modules: [
      "Module 1: Hardware Essentials: CPU, RAM, SSD vs HDD, Ports & Peripherals",
      "Module 2: Windows 11 Navigation, File Management & Keyboard Shortcuts",
      "Module 3: Professional Word Processing: Formatting, Reports & Resumes",
      "Module 4: Microsoft Excel / Google Sheets: Formulas, Sorting & Budgets",
      "Module 5: PowerPoint Presentations & Modern Slide Visuals",
      "Module 6: Internet Safety, Phishing Defense, Email Etiquette & Backups",
    ],
    handsOnProject: "Draft and print a complete professional portfolio, resume, and automated budget spreadsheet.",
    prerequisites: "None! Perfect for complete beginners.",
  },
  {
    id: "science-tech-stem",
    title: "Science & Technology STEM Maker Workshop",
    bengaliTitle: "বিজ্ঞান ও প্রযুক্তি স্টেম মেকার ওয়ার্কশপ",
    category: "STEM & Electronics",
    level: "All Levels / Youths",
    duration: "4 Weeks Hands-on Lab",
    schedule: "Friday Mornings",
    description: "Hands-on exploration of electronics, microcontrollers (ESP32 / Arduino), sensors, simple robotics, and introductory coding to ignite scientific creativity.",
    modules: [
      "Module 1: Electricity Basics: Circuits, Resistors, LEDs & Breadboards",
      "Module 2: Microcontroller Introduction (ESP32 / Arduino)",
      "Module 3: Reading Sensor Data: Temperature, Ultrasonic Distance, Light",
      "Module 4: Controlling Motors & Servo Actuators",
      "Module 5: IoT Basics: Sending Sensor Data over Wi-Fi",
      "Module 6: Capstone Project Showcase & Maker Demo",
    ],
    handsOnProject: "Build an automated smart environmental sensor station that triggers an alarm or alert.",
    prerequisites: "Curious mind and enthusiasm for hands-on building.",
  },
  {
    id: "freelancing-remote",
    title: "Freelancing & Remote Work Skills",
    bengaliTitle: "ফ্রিল্যান্সিং ও রিমোট ওয়ার্ক স্কিলস",
    category: "Earn Globally",
    level: "Beginner to Intermediate",
    duration: "6 Weeks (12 Sessions)",
    schedule: "Friday & Saturday Evenings",
    description: "Designed for college students and local youth who want to earn in USD from home. Build a real income stream on Fiverr and Upwork using graphic design, copywriting, data entry, and virtual assistant skills — global income without leaving Barishal.",
    modules: [
      "Module 1: The Freelancing Economy — Platforms, Mindset & Profile Setup",
      "Module 2: Graphic Design for Clients: Canva, Photoshop & Logo Work",
      "Module 3: Copywriting, SEO Content Writing & Blog Article Delivery",
      "Module 4: Data Entry, Web Research & Virtual Assistant Packages",
      "Module 5: Client Communication, Proposal Writing & On-Time Delivery",
      "Module 6: Payment Setup: Payoneer, bKash, Bank Transfers & Tax Basics",
    ],
    handsOnProject: "Launch a live Fiverr gig and win your first paid order within the course duration.",
    prerequisites: "Basic computer and internet skills. High motivation to earn independently.",
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// FULL PRODUCT CATALOG  (used by app/products/page.tsx)
// ─────────────────────────────────────────────────────────────────────────────

export type ProductCategorySlug =
  | "computers"
  | "mobile-gadgets"
  | "networking"
  | "servers"
  | "components"
  | "tools";

export interface CatalogProduct {
  id: string;
  name: string;
  category: string;
  categorySlug: ProductCategorySlug;
  specs: string;
  badge?: string;
  iconType: string;
  warranty: string;
}

export const productCategories: { label: string; slug: "all" | ProductCategorySlug }[] = [
  { label: "All Items", slug: "all" },
  { label: "Computers & Peripherals", slug: "computers" },
  { label: "Mobile Accessories", slug: "mobile-gadgets" },
  { label: "Networking", slug: "networking" },
  { label: "Server & Infrastructure", slug: "servers" },
  { label: "Electronic Components", slug: "components" },
  { label: "Tools & Tech Supplies", slug: "tools" },
];

export const catalog: CatalogProduct[] = [
  // 1. Computers, laptops, accessories and peripherals
  {
    id: "p1",
    name: "Business UltraBook 14\" (Intel Core i5 / 16GB RAM / 512GB NVMe)",
    category: "Computers & Laptops",
    categorySlug: "computers",
    specs: "Full HD IPS Anti-glare Display, Backlit Keyboard, All-day Battery, Win 11 Pro",
    badge: "Student & Office Choice",
    iconType: "laptop",
    warranty: "Official Brand Warranty",
  },
  {
    id: "p2",
    name: "Custom Productivity Workstation PC (Intel Core i7 / 32GB RAM / Dedicated GPU)",
    category: "Computers & Laptops",
    categorySlug: "computers",
    specs: "Tower Chassis, Liquid Cooled, Ultra-quiet 650W PSU, Dual Monitor DisplayPort",
    badge: "Built for Creators & Coders",
    iconType: "desktop",
    warranty: "3 Years Hardware Warranty",
  },
  {
    id: "p3",
    name: "Tactile Mechanical Keyboard with Detachable Type-C",
    category: "Accessories & Peripherals",
    categorySlug: "computers",
    specs: "Hot-swappable tactile brown switches, sound-dampening foam, ergonomic wrist rest",
    badge: "Typing Comfort",
    iconType: "keyboard",
    warranty: "1 Year Replacement Warranty",
  },
  {
    id: "p4",
    name: "24-Inch Full HD 100Hz IPS Monitor (Eye Care & Low Blue Light)",
    category: "Accessories & Peripherals",
    categorySlug: "computers",
    specs: "Ultra-slim bezel, 99% sRGB color accuracy, HDMI & DisplayPort inputs",
    badge: "Crisp Display",
    iconType: "monitor",
    warranty: "3 Years Official Warranty",
  },
  // 2. Mobile accessories and gadgets
  {
    id: "p5",
    name: "65W GaN Multi-Port Fast Charger (2x USB-C + 1x USB-A)",
    category: "Mobile Accessories & Gadgets",
    categorySlug: "mobile-gadgets",
    specs: "Power Delivery 3.0 & PPS support, compact foldable plug, charges laptops and phones",
    badge: "GaN Fast Charge",
    iconType: "charger",
    warranty: "1 Year Replacement Warranty",
  },
  {
    id: "p6",
    name: "Braided 100W USB-C to USB-C E-Marker Fast Charging Cable (2M)",
    category: "Mobile Accessories & Gadgets",
    categorySlug: "mobile-gadgets",
    specs: "Reinforced aluminum alloy shell, 480Mbps data sync, 20,000+ bend lifespan",
    badge: "Heavy Duty",
    iconType: "cable",
    warranty: "6 Months Warranty",
  },
  {
    id: "p7",
    name: "Active Noise Cancelling Wireless Earbuds (Bluetooth 5.3)",
    category: "Mobile Accessories & Gadgets",
    categorySlug: "mobile-gadgets",
    specs: "32-Hour battery with charging case, low-latency gaming mode, IPX5 water resistance",
    badge: "Clear Audio",
    iconType: "gadgets",
    warranty: "1 Year Official Warranty",
  },
  // 3. Networking equipment and components
  {
    id: "p8",
    name: "Gigabit Dual-Band Wi-Fi 6 Router (AX1800)",
    category: "Networking Equipment",
    categorySlug: "networking",
    specs: "1800 Mbps wireless speed, 4 high-gain antennas, OFDMA + MU-MIMO, WPA3 security",
    badge: "High Throughput",
    iconType: "wifi",
    warranty: "2 Years Replacement Warranty",
  },
  {
    id: "p9",
    name: "8-Port Gigabit Unmanaged Ethernet Switch (Metal Housing)",
    category: "Networking Equipment",
    categorySlug: "networking",
    specs: "Full Duplex 10/100/1000Mbps, silent fanless design, plug & play setup",
    badge: "Office Essential",
    iconType: "network",
    warranty: "3 Years Warranty",
  },
  {
    id: "p10",
    name: "CAT6 Pure Copper UTP Network Cable Roll (305m / 1000ft)",
    category: "Networking Equipment",
    categorySlug: "networking",
    specs: "23AWG solid copper conductors, 550MHz bandwidth, verified for PoE standards",
    badge: "Fluke Tested",
    iconType: "cable",
    warranty: "Standard Quality Assurance",
  },
  // 4. Server and infrastructure hardware
  {
    id: "p11",
    name: "Enterprise 4-Bay Network Attached Storage (NAS) Enclosure",
    category: "Server & Infrastructure",
    categorySlug: "servers",
    specs: "Quad-Core processor, 4GB DDR4 expandable RAM, dual 2.5GbE LAN ports, RAID 0/1/5/10",
    badge: "Data Security",
    iconType: "harddrive",
    warranty: "2 Years Manufacturer Warranty",
  },
  {
    id: "p12",
    name: "High-Endurance Server Grade 4TB 3.5\" Enterprise SATA HDD",
    category: "Server & Infrastructure",
    categorySlug: "servers",
    specs: "7200 RPM, 256MB Cache, 2 Million hours MTBF, designed for 24/7 continuous operation",
    badge: "24/7 Reliability",
    iconType: "harddrive",
    warranty: "5 Years Brand Warranty",
  },
  {
    id: "p13",
    name: "1U Rackmount Smart UPS 1000VA / 900W with LCD Display",
    category: "Server & Infrastructure",
    categorySlug: "servers",
    specs: "Pure Sine Wave output, automatic voltage regulation (AVR), surge & battery backup",
    badge: "Power Protection",
    iconType: "server",
    warranty: "2 Years Warranty",
  },
  // 5. Electrical and electronic components
  {
    id: "p14",
    name: "Microcontroller Maker Dev Kit (ESP32 / Wi-Fi + Bluetooth)",
    category: "Electronic Components",
    categorySlug: "components",
    specs: "Dual-Core 240MHz, 36 GPIO pins, breadboard, sensors, LEDs & jumper wires included",
    badge: "STEM & Robotics",
    iconType: "cpu",
    warranty: "Verified Working Unit",
  },
  {
    id: "p15",
    name: "Precision Digital Multimeter (Auto-Ranging 6000 Counts)",
    category: "Electronic Components",
    categorySlug: "components",
    specs: "True-RMS, AC/DC voltage & current, resistance, capacitance, frequency & temperature",
    badge: "Lab Grade",
    iconType: "tools",
    warranty: "1 Year Service Warranty",
  },
  // 6. Tools, cables and technology supplies
  {
    id: "p16",
    name: "64-in-1 Precision Magnetic Screwdriver Repair Toolkit",
    category: "Tools & Tech Supplies",
    categorySlug: "tools",
    specs: "S2 high-hardness steel bits, anti-static tweezers, spudgers, suction handle for laptops & phones",
    badge: "Technician Choice",
    iconType: "tools",
    warranty: "Lifetime Bit Quality",
  },
  {
    id: "p17",
    name: "Modular RJ45 / RJ11 Professional Ratchet Crimping Tool",
    category: "Tools & Tech Supplies",
    categorySlug: "tools",
    specs: "All-in-one cutting, stripping, and crimping mechanism with wire tester included",
    badge: "Network Installer",
    iconType: "wrench",
    warranty: "1 Year Warranty",
  },
  {
    id: "p18",
    name: "Premium Thermal Compound Paste (High Thermal Conductivity 8.5 W/mK)",
    category: "Tools & Tech Supplies",
    categorySlug: "tools",
    specs: "Non-conductive carbon-based formula, syringe applicator with spreader for CPU/GPU repasting",
    badge: "Cooling Essential",
    iconType: "tools",
    warranty: "Genuine Sealed",
  },
];
