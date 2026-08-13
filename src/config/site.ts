export const SITE = {
  name: "Martin Mbae",
  title: "Senior Software Engineer",
  tagline: "I design and ship payment systems that stay up when volume spikes.",
  summary:
    "Software engineer with 6+ years building scalable backends, Android products, and SaaS platforms. Deep experience in fintech, payment integrations, distributed systems, and cloud-native delivery—from concept through production.",
  location: "Kenya",
  email: "martin.c.mbae@gmail.com",
  phone: "+254705537065",
  linkedin: "https://www.linkedin.com/in/martin-mbae/",
  yearsExperience: 6,
} as const;

export const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;

export const SKILL_GROUPS = [
  {
    title: "Backend & Integration",
    items: [
      "Java (Spring Boot, Quarkus)",
      "Event-driven architecture (Kafka)",
      "Temporal workflows",
      "Docker",
      "SOAP & REST APIs",
      "Node.js (Express)",
      "Apache Camel",
    ],
  },
  {
    title: "Frontend & Mobile",
    items: [
      "Android Native",
      "Kotlin Multiplatform (KMP)",
      "Offline-first applications",
      "Next.js",
    ],
  },
  {
    title: "Databases & Data",
    items: [
      "PostgreSQL",
      "MongoDB",
      "SQL",
      "Firebase RTDB & Firestore",
    ],
  },
] as const;

export const EXPERIENCE = [
  {
    role: "Senior Software Engineer",
    company: "Cashia",
    period: "04/2025 – Present",
    highlights: [
      "Simplified legacy SOAP APIs into reusable backend libraries, cutting technical debt and speeding internal deployments.",
      "Re-engineered APIs and transaction flows, dramatically increasing processing capacity.",
      "Migrated core payment services from a monolith to scalable microservices.",
      "Built integration bridges across banking and telco APIs with 99.9% uptime for payment workflows.",
      "Implemented Temporal distributed workflows for reliable transaction orchestration and recovery.",
    ],
  },
  {
    role: "Senior Android Engineer",
    company: "Safaricom PLC",
    period: "04/2023 – 04/2025",
    highlights: [
      "Led Partner App development for agent and dealer customer registration.",
      "Built a custom OCR SDK that replaced a vendor SDK, saving ~$2M annually.",
      "Mentored junior developers and strengthened team Android practices.",
      "Owned CI/CD with Jenkins and kept Play Store experience sharp through rapid fixes.",
    ],
  },
  {
    role: "Android Engineer",
    company: "Safaricom PLC",
    period: "07/2021 – 03/2023",
    highlights: [
      "Drove Dynatrace monitoring integration across Safaricom apps from 45% to 100%.",
      "Contributed to the company Android playbook and dependency versioning standards.",
      "Trained teams on Firebase, Remote Config, and Firebase ML capabilities.",
    ],
  },
  {
    role: "Founder and Director",
    company: "Pesamask LTD",
    period: "04/2022 – 04/2025",
    highlights: [
      "Founded and grew a fintech product company from market need to live services.",
      "Integrated M-Pesa and Stripe payment rails with disciplined API management.",
      "Deployed services on AWS for scalable API delivery.",
      "Owned budgeting, risk, and regulatory compliance alongside product delivery.",
    ],
  },
  {
    role: "Android Engineer",
    company: "Vsoft Technologies",
    period: "05/2019 – 06/2021",
    highlights: [
      "Shipped native Android apps for clients including Tushibe, eBebewa, and ICS Academy.",
      "Balanced feature delivery with bug resolution across multiple product lines.",
    ],
  },
  {
    role: "Mobile Development Lead (DSC)",
    company: "Masinde Muliro University",
    period: "09/2019 – 08/2020",
    highlights: [
      "Led student Android cohorts in Java and Kotlin through weekly meetups.",
      "Guided Play Store releases and open-source library publishing on GitHub.",
    ],
  },
] as const;

export const PROJECTS = [
  {
    name: "Msomi",
    role: "Software Developer",
    url: "https://play.google.com/store/apps/details?id=com.siritop.msomi.android",
    description:
      "Student pocket money platform with NFC cashless payments, parental controls, and real-time spending insights for schools and families.",
    points: [
      "NFC-based student payments",
      "Offline card support",
      "Parental spending limits",
      "Real-time transaction history",
    ],
  },
  {
    name: "TikTok Games",
    role: "Sole Developer",
    url: "https://tiktokgames.io",
    description:
      "Interactive livestream gaming that turns TikTok likes, gifts, follows, and comments into real-time gameplay for creators.",
    points: [
      "Live event-driven minigames",
      "Low-latency interaction pipelines",
      "Higher livestream engagement",
    ],
  },
  {
    name: "myDailyReels",
    role: "Sole Developer",
    url: "https://mydailyreels.com/",
    description:
      "AI-powered social automation for scheduling, generating, and publishing short-form video across major platforms.",
    points: [
      "Multi-platform publishing",
      "AI video generation",
      "Subscription & credit monetization",
    ],
  },
  {
    name: "PesaMask",
    role: "Founder",
    url: null,
    description:
      "Privacy-focused money transfer platform with multi-provider rails across M-Pesa, Airtel Money, and Stripe.",
    points: [
      "Anonymous transfer workflows",
      "Multi-provider payments",
      "Secure processing flows",
    ],
  },
] as const;

export const HIGHLIGHTS = [
  {
    title: "Safaricom CEO Award",
    detail:
      "Two CEO Awards (12/2024) for innovation and customer experience with measurable business impact.",
  },
  {
    title: "Google Solutions Challenge",
    detail: "Placed 12th worldwide in the Google Solutions Challenge 2020.",
  },
  {
    title: "Google Hash Code 2020",
    detail: "Ranked 7th in Kenya with a score above 4,000,000 points.",
  },
  {
    title: "Open Source",
    detail: "Published functional Android libraries used by the developer community.",
  },
] as const;

export const EDUCATION = {
  school: "Masinde Muliro University of Science and Technology",
  degree: "Bachelor of Computer Science",
  period: "09/2016 – 12/2020",
} as const;
