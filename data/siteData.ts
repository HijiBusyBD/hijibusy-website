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
  bengaliDescription?: string;
  bengaliCurriculum?: string[];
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
  bengaliLegalName: "হিজিবিজি বিজনেস অ্যান্ড টেকনোলজি সেন্টার",
  descriptor: "Biz & Tech Center",
  tagline: "Work Smarter, Grow Faster.",
  slogan: "Learn · Build · Innovate",
  bengaliTagline: "কাজ হোক আরও সহজ, অগ্রগতি হোক আরও দ্রুত।",
  bengaliSlogan: "শিখুন · তৈরি করুন · উদ্ভাবন করুন",
  mission: "One destination for technology, food, education, and everyday needs — serving the community of Barishal and beyond.",
  bengaliMission: "প্রযুক্তি, শিক্ষা, পণ্য ও প্রয়োজনীয় সেবার সমন্বিত ঠিকানা।",
  heroHeadline: "Work Smarter, Grow Faster.",
  heroSlogan: "Learn · Build · Innovate",
  heroSubheadline: "Technology products, IT services, hands-on training, digital assistance, and fresh food — all under one roof at Barishal.",
  bengaliHeroHeadline: "কাজ হোক আরও সহজ, অগ্রগতি হোক আরও দ্রুত।",
  bengaliHeroSubheadline: "প্রযুক্তিপণ্য, কম্পিউটার ও আইটি সেবা, হাতে-কলমে প্রযুক্তি প্রশিক্ষণ, অনলাইন সেবা এবং নিত্যপ্রয়োজনীয় পণ্য--সবকিছু একই ছাদের নিচে।",
  domain: "hijibusy.com.bd",
  url: "https://hijibusy.com.bd",
  phone: "+8801608567339",
  phoneDisplay: "+880 1608-567339",
  whatsappNumber: "8801608567339",
  whatsappLink: "https://wa.me/8801608567339?text=Hello%20HijiBusy%20Team%2C%20I%20would%20like%20to%20inquire%20about%20your%20services.",
  email: "contact@hijibusy.com.bd",
  locationDisplay: "Narayanpur Bazar Bus Stand (Upstairs), Guthia, Wazirpur, Barishal — 8531",
  bengaliLocationDisplay: "নারায়ণপুর বাজার বাসস্ট্যান্ড (দোতলা), গুঠিয়া, উজিরপুর, বরিশাল - ৮৫৩১",
  locationShort: "Narayanpur Bazar Bus Stand (Upstairs)",
  googleMapsQuery: "https://maps.app.goo.gl/iRAoM7YFov5197mEA",
  workingHours: "Saturday – Thursday: 9:00 AM – 9:00 PM | Friday: 3:00 PM – 9:00 PM",
  bengaliWorkingHours: "শনিবার - বৃহস্পতিবার: সকাল ৯টা - রাত ৯টা | শুক্রবার: বিকেল ৩টা - রাত ৯টা",
};

export const businessCategories: ServiceItem[] = [
  {
    id: "store",
    title: "Computer & Technology Store",
    bengaliTitle: "কম্পিউটার ও প্রযুক্তি স্টোর",
    description: "Mobile phones, laptops, desktops, components, networking gear, accessories and maker electronics — all with verified reliability.",
    bengaliDescription: "মোবাইল ফোন, ল্যাপটপ, ডেস্কটপ কম্পিউটার, কম্পিউটার যন্ত্রাংশ, নেটওয়ার্কিং সরঞ্জাম, বিভিন্ন অ্যাক্সেসরিজ ও ইলেকট্রনিকস সামগ্রী--আপনার প্রয়োজন অনুযায়ী পণ্য বাছাইয়ে আমরা পাশে আছি।",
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
      "স্মার্টফোন ও মোবাইল অ্যাক্সেসরিজ",
      "নতুন ল্যাপটপ, কাস্টম ডেস্কটপ ও কম্পিউটার যন্ত্রাংশ",
      "কিবোর্ড, মাউস, মনিটর, স্পিকার ও অন্যান্য পেরিফেরাল",
      "রাউটার, নেটওয়ার্ক সুইচ ও নেটওয়ার্কিং সরঞ্জাম",
      "ইলেকট্রনিক কম্পোনেন্ট, ডেভ বোর্ড ও ডায়াগনস্টিক টুলস"
    ]
  },
  {
    id: "service",
    title: "Sales & Service Center",
    bengaliTitle: "সেলস ও সার্ভিস সেন্টার",
    description: "Professional hardware troubleshooting, precision diagnostics, chip-level laptop repair, and network support.",
    bengaliDescription: "ল্যাপটপ, ডেস্কটপ ও অন্যান্য প্রযুক্তিপণ্যের সমস্যা শনাক্তকরণ, মেরামত, রক্ষণাবেক্ষণ এবং প্রয়োজনীয় প্রযুক্তিগত সহায়তা--সেবায় স্বচ্ছতা ও যত্ন আমাদের অগ্রাধিকার।",
    icon: "Wrench",
    link: "/services",
    ctaLabel: "Book a Repair",
    bengaliCtaLabel: "মেরামতের জন্য যোগাযোগ করুন",
    highlights: [
      "Laptop display, motherboard & battery repairs",
      "Desktop cleaning, thermal repasting & upgrades",
      "OS setup, licensed software installation & antivirus",
      "Local Area Network (LAN) & Wi-Fi deployment",
      "Printer servicing, ink refills & hardware maintenance"
    ],
    bengaliHighlights: [
      "ল্যাপটপের ডিসপ্লে, মাদারবোর্ড ও ব্যাটারি মেরামত",
      "ডেস্কটপ পরিষ্কার, তাপ নিয়ন্ত্রণ ও হার্ডওয়্যার আপগ্রেড",
      "অপারেটিং সিস্টেম সেটআপ ও লাইসেন্সযুক্ত সফটওয়্যার ইনস্টলেশন",
      "LAN, Wi-Fi ও নেটওয়ার্ক স্থাপন ও কনফিগারেশন",
      "প্রিন্টার সার্ভিসিং, কার্ট্রিজ রিফিল ও রক্ষণাবেক্ষণ"
    ]
  },
  {
    id: "training",
    title: "Training & Technology Center",
    bengaliTitle: "ট্রেনিং ও প্রযুক্তি কেন্দ্র",
    description: "Hands-on, project-based education in modern computing, AI, Cloud, Linux, DevOps, and foundational IT skills.",
    bengaliDescription: "শুধু তাত্ত্বিক শিক্ষা নয়, বাস্তব কাজের মাধ্যমে আধুনিক প্রযুক্তি শেখার সুযোগ। কম্পিউটার শিক্ষা থেকে শুরু করে Artificial Intelligence, Cloud Computing, Linux ও DevOps--দক্ষতা অর্জনে থাকছে ব্যবহারিক প্রশিক্ষণ।",
    icon: "GraduationCap",
    link: "/training",
    ctaLabel: "View Courses",
    bengaliCtaLabel: "প্রশিক্ষণ কোর্স দেখুন",
    highlights: [
      "Artificial Intelligence & Generative AI workflows",
      "Cloud Infrastructure & AWS cloud engineering",
      "Linux terminal mastery, Bash & DevOps fundamentals",
      "Computer literacy, Office suite & internet security",
      "Small-batch practical workshops with real machines"
    ],
    bengaliHighlights: [
      "কৃত্রিম বুদ্ধিমত্তা (AI) ও Generative AI",
      "ক্লাউড কম্পিউটিং ও AWS",
      "Linux, Bash ও DevOps-এর ব্যবহারিক প্রশিক্ষণ",
      "কম্পিউটার পরিচালনা, অফিস অ্যাপ্লিকেশন ও ইন্টারনেট নিরাপত্তা",
      "ছোট ব্যাচে বাস্তব মেশিনে হাতে-কলমে ওয়ার্কশপ"
    ]
  },
  {
    id: "digital",
    title: "Digital Services & Assistance",
    bengaliTitle: "ডিজিটাল সার্ভিস ও সহায়তা",
    description: "Convenient online application assistance, official document drafting, precision scanning, and tech consultations.",
    bengaliDescription: "অনলাইন আবেদন, প্রয়োজনীয় কাগজপত্র তৈরি, প্রিন্টিং, ফটোকপি, স্ক্যানিং এবং প্রযুক্তি-সংক্রান্ত বিভিন্ন কাজে নির্ভরযোগ্য সহায়তা।",
    icon: "Globe",
    link: "/digital-services",
    ctaLabel: "Get Assistance",
    bengaliCtaLabel: "ডিজিটাল সেবা নিন",
    highlights: [
      "Govt portal applications, passport & university registrations",
      "Professional CV, document design & print-ready formatting",
      "High-speed color printing, photocopying & doc digitization",
      "Passport-size photo capture & laboratory photo print",
      "One-on-one digital assistance & personalized IT guidance"
    ],
    bengaliHighlights: [
      "সরকারি ওয়েবসাইটে আবেদন ও পাসপোর্ট-সংক্রান্ত সহায়তা",
      "বিশ্ববিদ্যালয়ে ভর্তি আবেদন ও অনলাইন নিবন্ধন",
      "পেশাদার CV তৈরি ও ডকুমেন্ট ফরম্যাটিং",
      "রঙিন প্রিন্ট, ফটোকপি ও ডকুমেন্ট স্ক্যানিং",
      "পাসপোর্ট সাইজ ছবি তোলা ও প্রিন্ট করা"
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
    bengaliDescription: "পরিবারের সাধ্যের মধ্যে মানসম্মত খাদ্যপণ্য পৌঁছে দেওয়ার লক্ষ্যে আমাদের পরিকল্পনায় রয়েছে তাজা ও হিমায়িত মাছ, মাংস এবং অন্যান্য খাদ্যপণ্যের সরবরাহ।",
    highlights: [
      "Frozen beef & mutton at fair community prices",
      "Fresh Hilsha, prawn & seasonal fish supply",
      "Affordable distribution for low-income households",
      "CSR-driven local food security initiatives",
      "Direct from trusted local suppliers — no middlemen"
    ],
    bengaliHighlights: [
      "গরু ও খাসির হিমায়িত মাংস",
      "ইলিশ, চিংড়ি ও মৌসুমি মাছ",
      "সাশ্রয়ী মূল্যে খাদ্যপণ্য সরবরাহ",
      "স্থানীয় পর্যায়ে খাদ্য সরবরাহব্যবস্থা গড়ে তোলার উদ্যোগ",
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
    bengaliDescription: "নিজস্ব ব্র্যান্ডে মানসম্মত ও সাশ্রয়ী ভোজ্যতেল উৎপাদন ও বাজারজাত করার পরিকল্পনা নিয়ে আসছে হিজিবিজি।",
    highlights: [
      "HijiBusy-branded edible cooking oil",
      "Locally produced & quality-tested",
      "Affordable pricing for everyday households",
      "Community distribution network across Barishal",
      "Supporting local agriculture and supply chains"
    ],
    bengaliHighlights: [
      "হিজিবিজি ব্র্যান্ডের ভোজ্যতেল",
      "স্থানীয়ভাবে উৎপাদন ও মান যাচাইয়ের উদ্যোগ",
      "পরিবারের দৈনন্দিন ব্যবহারের উপযোগী পণ্য",
      "স্থানীয় বাজারভিত্তিক সরবরাহব্যবস্থা",
      "স্থানীয় কৃষি ও সাপ্লাই চেইন সহায়তা"
    ]
  }
];

export const whyChooseHijiBusy = [
  {
    id: "all-in-one",
    title: "One Destination — Technology, Food & Services",
    bengaliTitle: "এক ঠিকানায় প্রযুক্তি, শিক্ষা, পণ্য ও সেবা",
    description: "From laptops and AI courses to fresh fish and cooking oil, HijiBusy is building an everything store for the Barishal community — tech, training, food, and daily needs under one brand.",
    bengaliDescription: "কম্পিউটার ও মোবাইল থেকে শুরু করে এআই প্রশিক্ষণ, ডিজিটাল সেবা এবং ভবিষ্যতের খাদ্যপণ্য--স্থানীয় মানুষের প্রয়োজনকে কেন্দ্র করে গড়ে উঠছে হিজিবিজি।",
    icon: "Layers"
  },
  {
    id: "practical-learning",
    title: "Practical, Skill-Oriented Learning",
    bengaliTitle: "ব্যবহারিক ও কর্মমুখী শিক্ষা",
    description: "We don't teach dry theory from slides. Our students work directly on real servers, cloud consoles, hardware rigs, and AI pipelines to gain marketable job-ready skills.",
    bengaliDescription: "শুধু বই বা স্লাইডের মধ্যে সীমাবদ্ধ নয়। বাস্তব কম্পিউটার, হার্ডওয়্যার, সার্ভার, ক্লাউড প্ল্যাটফর্ম ও AI টুল ব্যবহার করে শেখার সুযোগ তৈরি করাই আমাদের লক্ষ্য।",
    icon: "Cpu"
  },
  {
    id: "accessible-solutions",
    title: "Affordable & Fair Pricing for Everyone",
    bengaliTitle: "সবার সাধ্যের মধ্যে মানসম্মত সেবা",
    description: "Transparent pricing with no hidden charges — whether for a student laptop, a laptop repair, a cooking oil bottle, or a training course. We serve every budget with the same respect.",
    bengaliDescription: "পণ্য কেনা, কম্পিউটার মেরামত কিংবা প্রশিক্ষণ--প্রতিটি ক্ষেত্রেই সেবার মান, মূল্য ও শর্ত সম্পর্কে স্বচ্ছতা বজায় রাখার প্রতিশ্রুতি।",
    icon: "ShieldCheck"
  },
  {
    id: "personalized-support",
    title: "Personalized Customer Support",
    bengaliTitle: "ব্যক্তিগত যত্ন ও আন্তরিক সহায়তা",
    description: "Every problem receives dedicated attention. Our technicians and instructors take time to explain diagnoses, options, and best practices in plain language.",
    bengaliDescription: "প্রতিটি গ্রাহকের প্রয়োজন আলাদা। তাই সমস্যা বোঝা, সমাধানের বিকল্প জানানো এবং প্রয়োজনীয় পরামর্শ দেওয়াকে আমরা গুরুত্ব দিই।",
    icon: "HeartHandshake"
  },
  {
    id: "community-focused",
    title: "Community-Focused Approach",
    bengaliTitle: "স্থানীয় উন্নয়ন, বৈশ্বিক সম্ভাবনা",
    description: "Rooted in Bangladesh, empowering local youths, entrepreneurs, and families with the digital literacy and tech capabilities needed for modern livelihoods.",
    bengaliDescription: "স্থানীয় শিক্ষার্থী, তরুণ, উদ্যোক্তা ও পরিবারকে প্রযুক্তিগত দক্ষতায় এগিয়ে নিতে চাই, যেন তাঁরা নিজেদের সম্ভাবনাকে স্থানীয় ও আন্তর্জাতিক পর্যায়ে কাজে লাগাতে পারেন।",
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
    bengaliDescription: "কম্পিউটার ব্যবহারে আত্মবিশ্বাসী হয়ে উঠুন। টাইপিং, ফাইল ব্যবস্থাপনা, অফিস অ্যাপ্লিকেশন, ইন্টারনেট ও ইমেইল ব্যবহারের প্রয়োজনীয় দক্ষতা অর্জন করুন।",
    curriculum: [
      "Typing, file management & Windows navigation",
      "MS Word, Excel & PowerPoint for real tasks",
      "Safe internet, email & Google Workspace basics",
      "Smartphone productivity & mobile data safety",
      "Job application, CV formatting & digital forms"
    ],
    bengaliCurriculum: [
      "বাংলা ও ইংরেজি টাইপিং এবং ফাইল ব্যবস্থাপনা",
      "Windows পরিচালনা ও কম্পিউটারের মৌলিক ব্যবহার",
      "MS Word, Excel ও PowerPoint",
      "নিরাপদ ইন্টারনেট, ইমেইল ও Google Workspace-এর প্রাথমিক ব্যবহার",
      "চাকরির আবেদন, CV ফরম্যাটিং ও ডিজিটাল ফর্ম পূরণ"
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
    bengaliDescription: "অনলাইনে কাজ করার জন্য প্রয়োজনীয় দক্ষতা, কাজের ধরন, ক্লায়েন্টের সঙ্গে যোগাযোগ এবং মার্কেটপ্লেস ব্যবহারের বাস্তব ধারণা অর্জন করুন।",
    curriculum: [
      "Setting up professional Fiverr & Upwork profiles",
      "Graphic design basics with Canva & Photoshop",
      "Copywriting, content writing & SEO fundamentals",
      "Data entry, lead generation & virtual assistant tasks",
      "Payment methods: Payoneer, bKash & bank transfers"
    ],
    bengaliCurriculum: [
      "Fiverr ও Upwork-এ প্রোফাইল তৈরি ও সাজানো",
      "Canva ও Photoshop দিয়ে গ্রাফিক ডিজাইনের প্রাথমিক কাজ",
      "কপিরাইটিং ও কনটেন্ট রাইটিং",
      "SEO ও ডেটা এন্ট্রির মৌলিক ধারণা",
      "Payoneer, bKash ও ব্যাংক ট্রান্সফারে পেমেন্ট পদ্ধতি"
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
    bengaliDescription: "আধুনিক AI টুল ব্যবহার করে কাজের দক্ষতা ও উৎপাদনশীলতা বাড়াতে শিখুন। লেখালেখি, গবেষণা, ছবি তৈরি, কোডিং ও দৈনন্দিন কাজের অটোমেশনে AI-এর ব্যবহারিক প্রয়োগ জানুন।",
    curriculum: [
      "ChatGPT, Gemini & Claude — practical daily use",
      "Prompt engineering for writing, coding & data tasks",
      "AI image generation: Midjourney, DALL-E, Stable Diffusion",
      "Automating repetitive work with AI tools",
      "Capstone: build a personal AI-powered business tool"
    ],
    bengaliCurriculum: [
      "ChatGPT, Gemini ও Claude-এর ব্যবহার",
      "কার্যকর নির্দেশনা বা Prompt Engineering",
      "AI দিয়ে লেখা, গবেষণা ও কোডিং",
      "AI-ভিত্তিক ছবি তৈরি ও সহজ Workflow Automation",
      "ব্যক্তিগত AI-চালিত ব্যবসায়িক টুল তৈরির ক্যাপস্টোন প্রজেক্ট"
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
    bengaliDescription: "ক্লাউড প্রযুক্তির বাস্তব ব্যবহার শিখুন। AWS ব্যবহার করে সার্ভার তৈরি, ডেটা সংরক্ষণ, নিরাপত্তা ব্যবস্থাপনা এবং ওয়েবসাইট হোস্টিংয়ের হাতে-কলমে অভিজ্ঞতা অর্জন করুন।",
    curriculum: [
      "Cloud concepts & AWS Free Tier hands-on setup",
      "EC2 servers, S3 storage & IAM permissions",
      "Host a live website on AWS — by Week 3",
      "RDS database, monitoring & cost control",
      "AWS Cloud Practitioner certification prep"
    ],
    bengaliCurriculum: [
      "ক্লাউড কম্পিউটিংয়ের মৌলিক ধারণা",
      "AWS অ্যাকাউন্ট ও Free Tier ব্যবহারের নিয়ম",
      "EC2, S3 ও IAM-এর ব্যবহার",
      "ক্লাউডে ওয়েবসাইট হোস্টিং ও সার্ভার ব্যবস্থাপনা",
      "AWS Cloud Practitioner সার্টিফিকেশন প্রস্তুতি"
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
  bengaliDescription?: string;
  capabilities: string[];
  bengaliCapabilities?: string[];
  turnaround: string;
}

export const servicesList: ServiceDetail[] = [
  {
    id: "laptop-repair",
    title: "Computer & Laptop Servicing",
    bengaliTitle: "কম্পিউটার ও ল্যাপটপ সার্ভিসিং",
    icon: "laptop",
    description: "Comprehensive chip-level motherboards, display hinge repairs, broken screen replacements, thermal servicing, and keyboard repairs for all major laptop brands.",
    bengaliDescription: "সব প্রধান ব্র্যান্ডের ল্যাপটপের চিপ-লেভেল মাদারবোর্ড মেরামত, ডিসপ্লে হিঞ্জ, স্ক্রিন পরিবর্তন, তাপ নিয়ন্ত্রণ সার্ভিস ও কিবোর্ড মেরামত।",
    capabilities: [
      "Chip-level motherboard repair & short-circuit fixing",
      "Screen / LCD replacement (FHD, IPS, OLED)",
      "Battery replacement & charging port DC-jack fixes",
      "Broken hinge re-fabrication & body overhaul",
      "Full internal dust cleaning & thermal paste re-application",
    ],
    bengaliCapabilities: [
      "চিপ-লেভেল মাদারবোর্ড মেরামত ও শর্ট-সার্কিট সমাধান",
      "স্ক্রিন / এলসিডি পরিবর্তন (FHD, IPS, OLED)",
      "ব্যাটারি ও চার্জিং পোর্ট DC-জ্যাক মেরামত",
      "ভাঙা হিঞ্জ পুনর্নির্মাণ ও বডি ওভারহল",
      "সম্পূর্ণ ভেতর পরিষ্কার ও থার্মাল পেস্ট প্রতিস্থাপন",
    ],
    turnaround: "Same-Day to 48 Hours",
  },
  {
    id: "mobile-repair",
    title: "Mobile Device Servicing",
    bengaliTitle: "মোবাইল ডিভাইস সার্ভিসিং",
    icon: "smartphone",
    description: "Expert diagnostics and repairs for smartphones and tablets. Screen replacements, battery swaps, audio issues, and water damage recovery.",
    bengaliDescription: "স্মার্টফোন ও ট্যাবলেটের দক্ষ ডায়াগনস্টিক ও মেরামত। স্ক্রিন পরিবর্তন, ব্যাটারি বদল, অডিও সমস্যা ও পানিজনিত ক্ষতি সমাধান।",
    capabilities: [
      "Original display and touch-digitizer replacement",
      "High-capacity battery replacements with health warranty",
      "Charging port, speaker, mic & camera module repairs",
      "OS boot-loop recovery, software flashing & unlocking",
      "Micro-soldering & logic board troubleshooting",
    ],
    bengaliCapabilities: [
      "অরিজিনাল ডিসপ্লে ও টাচ-ডিজিটাইজার পরিবর্তন",
      "উচ্চ ক্ষমতার ব্যাটারি প্রতিস্থাপন",
      "চার্জিং পোর্ট, স্পিকার, মাইক ও ক্যামেরা মডিউল মেরামত",
      "OS বুট-লুপ রিকভারি, সফটওয়্যার ফ্ল্যাশিং ও আনলক",
      "মাইক্রো-সোল্ডারিং ও লজিক বোর্ড সমস্যা সমাধান",
    ],
    turnaround: "2 to 24 Hours",
  },
  {
    id: "hardware-troubleshoot",
    title: "Hardware Troubleshooting & Upgrades",
    bengaliTitle: "হার্ডওয়্যার সমস্যা সমাধান ও আপগ্রেড",
    icon: "cpu",
    description: "System slowing down? We diagnose bottleneck components and provide certified SSD speed upgrades, RAM expansions, power supply replacements, and GPU installations.",
    bengaliDescription: "কম্পিউটার ধীর হয়ে গেছে? আমরা বটলনেক কম্পোনেন্ট শনাক্ত করে SSD আপগ্রেড, RAM বৃদ্ধি, পাওয়ার সাপ্লাই পরিবর্তন ও GPU ইনস্টলেশন করি।",
    capabilities: [
      "HDD to ultra-fast NVMe/SATA SSD migration with zero data loss",
      "RAM capacity & dual-channel speed upgrades",
      "Power Supply (PSU) testing & replacement",
      "BIOS chip flashing & CMOS battery replacement",
      "Custom PC assembly & cable management",
    ],
    bengaliCapabilities: [
      "HDD থেকে NVMe/SATA SSD মাইগ্রেশন — ডেটা ক্ষতি ছাড়াই",
      "RAM ক্যাপাসিটি বৃদ্ধি ও ডুয়াল-চ্যানেল আপগ্রেড",
      "পাওয়ার সাপ্লাই (PSU) পরীক্ষা ও পরিবর্তন",
      "BIOS চিপ ফ্ল্যাশিং ও CMOS ব্যাটারি প্রতিস্থাপন",
      "কাস্টম পিসি অ্যাসেম্বলি ও ক্যাবল ম্যানেজমেন্ট",
    ],
    turnaround: "Same-Day Service",
  },
  {
    id: "software-config",
    title: "Software Installation & Configuration",
    bengaliTitle: "সফটওয়্যার ইনস্টলেশন ও কনফিগারেশন",
    icon: "terminal",
    description: "Clean OS installations, driver optimization, software configurations, data recovery, malware removal, and essential productivity suites.",
    bengaliDescription: "পরিষ্কার OS ইনস্টলেশন, ড্রাইভার অপ্টিমাইজেশন, সফটওয়্যার কনফিগারেশন, ডেটা রিকভারি ও ম্যালওয়্যার অপসারণ।",
    capabilities: [
      "Genuine Windows 10/11 & Linux distributions setup",
      "Virus, spyware, adware & ransomware deep removal",
      "Accidentally formatted partition data recovery",
      "Accounting, engineering & graphics suite installation",
      "Automated system backup & cloud synchronization setup",
    ],
    bengaliCapabilities: [
      "অরিজিনাল Windows 10/11 ও Linux সেটআপ",
      "ভাইরাস, স্পাইওয়্যার ও র‍্যানসমওয়্যার গভীর অপসারণ",
      "ভুলবশত ফরম্যাট হওয়া পার্টিশন থেকে ডেটা রিকভারি",
      "অ্যাকাউন্টিং, ইঞ্জিনিয়ারিং ও গ্রাফিক্স সফটওয়্যার ইনস্টলেশন",
      "স্বয়ংক্রিয় সিস্টেম ব্যাকআপ ও ক্লাউড সিঙ্ক্রোনাইজেশন সেটআপ",
    ],
    turnaround: "1 to 3 Hours",
  },
  {
    id: "networking-it",
    title: "Networking & IT Support",
    bengaliTitle: "নেটওয়ার্কিং ও আইটি সাপোর্ট",
    icon: "wifi",
    description: "Reliable internet and local network setups for homes, retail shops, coaching centers, and offices. Wi-Fi dead-zone elimination and secure firewall configs.",
    bengaliDescription: "বাড়ি, দোকান, কোচিং সেন্টার ও অফিসের জন্য নির্ভরযোগ্য ইন্টারনেট ও নেটওয়ার্ক সেটআপ। Wi-Fi ডেড-জোন দূর করা ও নিরাপদ ফায়ারওয়াল কনফিগারেশন।",
    capabilities: [
      "Router, access point & range extender configuration",
      "Office LAN structured cabling & RJ45 termination",
      "Bandwidth management, QoS & guest Wi-Fi segregation",
      "Network Attached Storage (NAS) & file sharing setup",
      "On-site emergency network troubleshooting",
    ],
    bengaliCapabilities: [
      "রাউটার, অ্যাক্সেস পয়েন্ট ও রেঞ্জ এক্সটেন্ডার কনফিগারেশন",
      "অফিস LAN ক্যাবলিং ও RJ45 টার্মিনেশন",
      "ব্যান্ডউইথ ম্যানেজমেন্ট, QoS ও গেস্ট Wi-Fi আলাদা করা",
      "নেটওয়ার্ক অ্যাটাচড স্টোরেজ (NAS) ও ফাইল শেয়ারিং সেটআপ",
      "অন-সাইট জরুরি নেটওয়ার্ক সমস্যা সমাধান",
    ],
    turnaround: "On-Site Scheduled",
  },
  {
    id: "printer-support",
    title: "Printer & Peripheral Support",
    bengaliTitle: "প্রিন্টার ও পেরিফেরাল সার্ভিস",
    icon: "printer",
    description: "Keep your document workflow moving. Servicing for laser printers, ink-tank printers, scanners, barcode readers, and receipt printers.",
    bengaliDescription: "আপনার ডকুমেন্ট ওয়ার্কফ্লো চালু রাখুন। লেজার প্রিন্টার, ইঙ্ক-ট্যাংক প্রিন্টার, স্ক্যানার, বারকোড রিডার ও রিসিট প্রিন্টার সার্ভিসিং।",
    capabilities: [
      "Ink-tank head cleaning, unclogging & pipe priming",
      "Laserjet toner refilling, drum & blade replacement",
      "Paper jam fixing & roller replacement",
      "Network printer sharing across multiple office computers",
      "Scanner & POS peripheral driver integration",
    ],
    bengaliCapabilities: [
      "ইঙ্ক-ট্যাংক হেড পরিষ্কার ও আনক্লগিং",
      "লেজারজেট টোনার রিফিলিং, ড্রাম ও ব্লেড পরিবর্তন",
      "পেপার জ্যাম ঠিক করা ও রোলার পরিবর্তন",
      "একাধিক অফিস কম্পিউটারে নেটওয়ার্ক প্রিন্টার শেয়ারিং",
      "স্ক্যানার ও POS পেরিফেরাল ড্রাইভার ইন্টিগ্রেশন",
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
  bengaliDescription?: string;
  modules: string[];
  bengaliCurriculum?: string[];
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
    bengaliDescription: "AI-র প্রকৃত ব্যবহার শিখুন। Prompt Engineering, RAG, লোকাল LLM এবং AI টুল দিয়ে ব্যবহারিক ব্যবসায়িক ওয়ার্কফ্লো তৈরি করতে শিখুন।",
    modules: [
      "Module 1: Foundations of Machine Learning & Neural Networks",
      "Module 2: LLM Architecture, Prompting Techniques & Context Windows",
      "Module 3: Generative Content, Image Synthesis & Multimodal Tools",
      "Module 4: Automating Document Analysis & Data Extraction with APIs",
      "Module 5: Building Autonomous Task Agents & Chatbots",
      "Module 6: Responsible AI, Prompt Security & Capstone Deployment",
    ],
    bengaliCurriculum: [
      "মডিউল ১: মেশিন লার্নিং ও নিউরাল নেটওয়ার্কের ভিত্তি",
      "মডিউল ২: LLM আর্কিটেকচার ও Prompt Engineering",
      "মডিউল ৩: জেনারেটিভ কনটেন্ট, ছবি তৈরি ও মাল্টিমোডাল টুলস",
      "মডিউল ৪: API দিয়ে ডকুমেন্ট বিশ্লেষণ ও ডেটা নিষ্কাশন",
      "মডিউল ৫: স্বায়ত্তশাসিত Task Agent ও Chatbot তৈরি",
      "মডিউল ৬: দায়িত্বশীল AI, Prompt নিরাপত্তা ও ক্যাপস্টোন",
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
    bengaliDescription: "Amazon Web Services ব্যবহার করে স্কেলেবল ক্লাউড আর্কিটেকচার ডিজাইন ও পরিচালনা শিখুন। EC2, S3, VPC, IAM ও অটো-স্কেলিংয়ে হাতে-কলমে অভিজ্ঞতা নিন।",
    modules: [
      "Module 1: Virtualization, Data Centers & Cloud Value Proposition",
      "Module 2: Identity & Access Management (IAM) and Cloud Security",
      "Module 3: Compute at Scale — Amazon EC2 & Elastic Load Balancers",
      "Module 4: Object & Block Storage — S3, EBS & Cloud Backups",
      "Module 5: Virtual Private Cloud (VPC), Subnets, Route Tables & Gateways",
      "Module 6: Monitoring with CloudWatch, Cost Optimization & Exam Prep",
    ],
    bengaliCurriculum: [
      "মডিউল ১: ভার্চুয়ালাইজেশন, ডেটা সেন্টার ও ক্লাউডের মূল্য",
      "মডিউল ২: IAM ও ক্লাউড নিরাপত্তা ব্যবস্থাপনা",
      "মডিউল ৩: EC2 ও Elastic Load Balancer দিয়ে স্কেলেবল কম্পিউট",
      "মডিউল ৪: S3, EBS ও ক্লাউড ব্যাকআপ স্টোরেজ",
      "মডিউল ৫: VPC, সাবনেট, রুট টেবিল ও গেটওয়ে",
      "মডিউল ৬: CloudWatch মনিটরিং, খরচ অপ্টিমাইজেশন ও পরীক্ষা প্রস্তুতি",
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
    bengaliDescription: "আধুনিক ইন্টারনেটের মেরুদণ্ড। Linux টার্মিনাল, ব্যবহারকারী অনুমতি, bash অটোমেশন, Docker কন্টেইনার ও CI/CD পাইপলাইন আয়ত্ত করুন।",
    modules: [
      "Module 1: Linux Architecture, Directory Hierarchy & Essential CLI Tools",
      "Module 2: User Privileges, File Permissions (chmod/chown) & SSH Keys",
      "Module 3: Package Managers (APT/YUM), Systemd Services & Cron Jobs",
      "Module 4: Bash Shell Scripting & Server Automation Routines",
      "Module 5: Docker Fundamentals: Images, Containers & Dockerfiles",
      "Module 6: Git Collaborations & Basic GitHub Actions CI/CD Pipeline",
    ],
    bengaliCurriculum: [
      "মডিউল ১: Linux আর্কিটেকচার ও প্রয়োজনীয় CLI টুলস",
      "মডিউল ২: ব্যবহারকারী অনুমতি, chmod/chown ও SSH কী",
      "মডিউল ৩: প্যাকেজ ম্যানেজার, Systemd সার্ভিস ও Cron জব",
      "মডিউল ৪: Bash শেল স্ক্রিপটিং ও সার্ভার অটোমেশন",
      "মডিউল ৫: Docker ইমেজ, কন্টেইনার ও Dockerfile",
      "মডিউল ৬: Git সহযোগিতা ও GitHub Actions CI/CD পাইপলাইন",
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
    bengaliDescription: "ফিজিক্যাল ও ডিজিটাল ইন্টারনেট কীভাবে সংযুক্ত তা বুঝুন। OSI মডেল, TCP/IP, IPv4 সাবনেটিং, রাউটার, সুইচ, DNS, DHCP ও Wi-Fi নিরাপত্তা শিখুন।",
    modules: [
      "Module 1: OSI 7-Layer Model & TCP/IP Protocol Suite",
      "Module 2: IPv4 Addressing, Subnetting & CIDR Calculation",
      "Module 3: Structured Cabling: UTP, STP, Crimping & Patch Panels",
      "Module 4: Switch Configurations, VLANs & Trunking",
      "Module 5: Routing Protocols, NAT, Firewalls & Port Forwarding",
      "Module 6: Network Troubleshooting with Wireshark & Ping/Traceroute",
    ],
    bengaliCurriculum: [
      "মডিউল ১: OSI ৭-স্তর মডেল ও TCP/IP প্রোটোকল সুইট",
      "মডিউল ২: IPv4 অ্যাড্রেসিং, সাবনেটিং ও CIDR গণনা",
      "মডিউল ৩: স্ট্রাকচার্ড ক্যাবলিং, UTP ক্রিম্পিং ও প্যাচ প্যানেল",
      "মডিউল ৪: সুইচ কনফিগারেশন, VLAN ও ট্রাংকিং",
      "মডিউল ৫: রাউটিং প্রোটোকল, NAT, ফায়ারওয়াল ও পোর্ট ফরওয়ার্ডিং",
      "মডিউল ৬: Wireshark ও Ping/Traceroute দিয়ে নেটওয়ার্ক সমস্যা সমাধান",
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
    bengaliDescription: "শিক্ষার্থী, চাকরিপ্রার্থী ও পেশাদারদের জন্য ডিজিটাল ভিত্তি। OS ব্যবহার, Word, Excel, নিরাপদ ইন্টারনেট ও ক্লাউড স্টোরেজ শিখুন।",
    modules: [
      "Module 1: Hardware Essentials: CPU, RAM, SSD vs HDD, Ports & Peripherals",
      "Module 2: Windows 11 Navigation, File Management & Keyboard Shortcuts",
      "Module 3: Professional Word Processing: Formatting, Reports & Resumes",
      "Module 4: Microsoft Excel / Google Sheets: Formulas, Sorting & Budgets",
      "Module 5: PowerPoint Presentations & Modern Slide Visuals",
      "Module 6: Internet Safety, Phishing Defense, Email Etiquette & Backups",
    ],
    bengaliCurriculum: [
      "মডিউল ১: হার্ডওয়্যার পরিচিতি: CPU, RAM, SSD, পোর্ট ও পেরিফেরাল",
      "মডিউল ২: Windows 11 পরিচালনা, ফাইল ব্যবস্থাপনা ও কিবোর্ড শর্টকাট",
      "মডিউল ৩: Word প্রসেসিং: ফরম্যাটিং, রিপোর্ট ও সিভি তৈরি",
      "মডিউল ৪: Excel / Google Sheets: ফর্মুলা, সর্টিং ও বাজেট",
      "মডিউল ৫: PowerPoint প্রেজেন্টেশন ও আধুনিক স্লাইড ডিজাইন",
      "মডিউল ৬: ইন্টারনেট নিরাপত্তা, ফিশিং প্রতিরোধ ও ইমেইল শিষ্টাচার",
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
    bengaliDescription: "ইলেকট্রনিক্স, মাইক্রোকন্ট্রোলার (ESP32/Arduino), সেন্সর ও সিম্পল রোবোটিক্সের হাতে-কলমে অন্বেষণ — বৈজ্ঞানিক সৃজনশীলতা জাগানোর জন্য।",
    modules: [
      "Module 1: Electricity Basics: Circuits, Resistors, LEDs & Breadboards",
      "Module 2: Microcontroller Introduction (ESP32 / Arduino)",
      "Module 3: Reading Sensor Data: Temperature, Ultrasonic Distance, Light",
      "Module 4: Controlling Motors & Servo Actuators",
      "Module 5: IoT Basics: Sending Sensor Data over Wi-Fi",
      "Module 6: Capstone Project Showcase & Maker Demo",
    ],
    bengaliCurriculum: [
      "মডিউল ১: বিদ্যুতের মূল বিষয়: সার্কিট, রেজিস্টর, LED ও ব্রেডবোর্ড",
      "মডিউল ২: মাইক্রোকন্ট্রোলার পরিচিতি (ESP32 / Arduino)",
      "মডিউল ৩: সেন্সর ডেটা পড়া: তাপমাত্রা, দূরত্ব ও আলো",
      "মডিউল ৪: মোটর ও সার্ভো অ্যাকচুয়েটর নিয়ন্ত্রণ",
      "মডিউল ৫: IoT বেসিক: Wi-Fi দিয়ে সেন্সর ডেটা পাঠানো",
      "মডিউল ৬: ক্যাপস্টোন প্রজেক্ট শোকেস ও মেকার ডেমো",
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
    bengaliDescription: "কলেজ শিক্ষার্থী ও স্থানীয় তরুণদের জন্য — ঘরে বসেই USD আয় করুন। Fiverr ও Upwork-এ গ্রাফিক ডিজাইন, কপিরাইটিং, ডেটা এন্ট্রি ও ভার্চুয়াল অ্যাসিস্ট্যান্ট স্কিল দিয়ে বরিশাল থেকেই বৈশ্বিক আয় করুন।",
    modules: [
      "Module 1: The Freelancing Economy — Platforms, Mindset & Profile Setup",
      "Module 2: Graphic Design for Clients: Canva, Photoshop & Logo Work",
      "Module 3: Copywriting, SEO Content Writing & Blog Article Delivery",
      "Module 4: Data Entry, Web Research & Virtual Assistant Packages",
      "Module 5: Client Communication, Proposal Writing & On-Time Delivery",
      "Module 6: Payment Setup: Payoneer, bKash, Bank Transfers & Tax Basics",
    ],
    bengaliCurriculum: [
      "মডিউল ১: ফ্রিল্যান্সিং ইকোনমি — প্ল্যাটফর্ম, মানসিকতা ও প্রোফাইল সেটআপ",
      "মডিউল ২: ক্লায়েন্টদের জন্য গ্রাফিক ডিজাইন: Canva, Photoshop ও লোগো",
      "মডিউল ৩: কপিরাইটিং, SEO কনটেন্ট রাইটিং ও ব্লগ আর্টিকেল",
      "মডিউল ৪: ডেটা এন্ট্রি, ওয়েব রিসার্চ ও ভার্চুয়াল অ্যাসিস্ট্যান্ট",
      "মডিউল ৫: ক্লায়েন্ট যোগাযোগ, প্রপোজাল রাইটিং ও সময়মতো ডেলিভারি",
      "মডিউল ৬: পেমেন্ট সেটআপ: Payoneer, বিকাশ ও ব্যাংক ট্রান্সফার",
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

export const productCategories: { label: string; labelBn: string; slug: "all" | ProductCategorySlug }[] = [
  { label: "All Items",                slug: "all",           labelBn: "সকল পণ্য" },
  { label: "Computers & Peripherals",  slug: "computers",     labelBn: "কম্পিউটার ও পেরিফেরাল" },
  { label: "Mobile Accessories",       slug: "mobile-gadgets",labelBn: "মোবাইল অ্যাক্সেসরিজ" },
  { label: "Networking",               slug: "networking",    labelBn: "নেটওয়ার্কিং" },
  { label: "Server & Infrastructure",  slug: "servers",       labelBn: "সার্ভার ও ইনফ্রাস্ট্রাকচার" },
  { label: "Electronic Components",    slug: "components",    labelBn: "ইলেকট্রনিক কম্পোনেন্ট" },
  { label: "Tools & Tech Supplies",    slug: "tools",         labelBn: "টুলস ও প্রযুক্তি সামগ্রী" },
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
