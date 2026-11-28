import { blogPosts } from "@/lib/blog-data"

export interface SearchItem {
  id: string
  title: string
  description: string
  category: "Navigation" | "Articles" | "Experience" | "Credentials"
  href: string
  keywords?: string[]
}

export const SEARCH_ITEMS: SearchItem[] = [
  // Navigation pages
  {
    id: "nav-home",
    title: "Home",
    description: "Welcome page, quick facts, philosophy, and overview of Martin Lužák",
    category: "Navigation",
    href: "/",
    keywords: ["overview", "main", "start", "cv", "portfolio"],
  },
  {
    id: "nav-about",
    title: "About Me & CV",
    description: "Full professional background, detailed career timeline, and core values",
    category: "Navigation",
    href: "/introduction",
    keywords: ["curriculum vitae", "experience", "bio", "education", "mentoring"],
  },
  {
    id: "nav-projects",
    title: "Projects & Side Work",
    description: "Enterprise milestones, side projects, video editing, and web applications",
    category: "Navigation",
    href: "/apps",
    keywords: ["portfolio", "work", "apps", "code", "side projects"],
  },
  {
    id: "app-dishes-before-kisses",
    title: "Dishes Before Kisses",
    description: "Rom-com web game: a messy and a tidy partner share one apartment for 14 days",
    category: "Navigation",
    href: "/apps#dishes-before-kisses",
    keywords: ["dishes before kisses", "game", "hra", "web game", "rom-com", "life sim", "simulator", "mess", "tid", "upratovanie"],
  },
  {
    id: "app-pendler",
    title: "Pendler",
    description: "Guide for commuters between Slovakia and AT, CZ, HU, PL, UA – taxes, insurance, net salary, offices",
    category: "Navigation",
    href: "/apps/pendler",
    keywords: ["pendler", "commuter", "cross-border", "work abroad", "dochádzanie", "práca v zahraničí", "čistá mzda", "rakúsko"],
  },
  {
    id: "app-inspiration",
    title: "Inspiration",
    description: "Daily quote picked, verified and translated by a team of AI agents (Claude)",
    category: "Navigation",
    href: "/apps#inspiration",
    keywords: ["inspiration", "quote", "citát", "ai agents", "agenti", "claude", "motivation", "motivácia"],
  },
  {
    id: "app-time2go",
    title: "time2go",
    description: "Public transport journey planner for Central Europe (SK, CZ, HU, PL, AT)",
    category: "Navigation",
    href: "/apps/time2go",
    keywords: ["time2go", "transport", "train", "bus", "timetable", "app", "cestovné poriadky", "vlak"],
  },
  {
    id: "nav-certs",
    title: "Certificates & Badges",
    description: "Verified global credentials in Agile, Project Management, and Negotiation",
    category: "Navigation",
    href: "/certificates",
    keywords: ["certifications", "atlassian", "jira", "ani", "diploma"],
  },
  {
    id: "nav-blog",
    title: "Blog & Technical Notes",
    description: "Articles on Next.js 16, LLMs, MCP protocol, and modern systems engineering",
    category: "Navigation",
    href: "/blog",
    keywords: ["writing", "articles", "tutorials", "posts"],
  },
  {
    id: "nav-workbench",
    title: "Workbench & Lab",
    description: "Interactive playgrounds, utilities, and experimental prototypes",
    category: "Navigation",
    href: "/workbench",
    keywords: ["lab", "tools", "playground", "experiments"],
  },
  {
    id: "nav-terminal",
    title: "Interactive Linux Terminal (Easter Egg)",
    description: "Full-blown browser bash terminal with neofetch, matrix, cowsay, sl, cat, themes and easter eggs",
    category: "Navigation",
    href: "#terminal",
    keywords: ["terminal", "linux", "bash", "cli", "shell", "matrix", "cmatrix", "neofetch", "cowsay", "easter egg", "command prompt", "arch"],
  },

  // Career Milestones & Experience
  {
    id: "exp-marlink",
    title: "Marlink — Maritime Satellite & Starlink Support",
    description: "Tier 2 enterprise satellite networks, VSAT terminal debugging, and Starlink fleet operations",
    category: "Experience",
    href: "/apps#marlink",
    keywords: ["satellite", "starlink", "vsat", "maritime", "networking", "tier 2", "sla", "router"],
  },
  {
    id: "exp-dpd",
    title: "ForesServices / DPD — Logistics Monitoring & API Testing",
    description: "Zabbix system health monitoring across 4 European countries and Insomnia regression testing",
    category: "Experience",
    href: "/apps#dpd",
    keywords: ["dpd", "zabbix", "monitoring", "api", "insomnia", "logistics", "servers"],
  },
  {
    id: "exp-rcpc",
    title: "RCPC — Banking Terminals & Croatia Euro Transition",
    description: "High-availability payment terminals, Oracle SQL configurations, and Raiffeisen to KBC acquisition",
    category: "Experience",
    href: "/apps#rcpc",
    keywords: ["banking", "kbc", "raiffeisen", "oracle", "sql", "euro", "pos terminals"],
  },
  {
    id: "exp-diatyrnavia",
    title: "DIATYRNAVIA — Senior Friendly 2023 Award",
    description: "M365 administration, digital skills enablement for seniors, and national award-winning media production",
    category: "Experience",
    href: "/apps#diatyrnavia",
    keywords: ["senior friendly", "award", "m365", "ngo", "executive assistant", "video"],
  },

  // Verified Credentials
  {
    id: "cert-agile",
    title: "Atlassian Agile Project Management",
    description: "Professional Certificate covering Agile methodologies, sprint planning, and Jira architecture",
    category: "Credentials",
    href: "/certificates",
    keywords: ["atlassian", "jira", "agile", "scrum", "sprint", "kanban"],
  },
  {
    id: "cert-negotiation",
    title: "Negotiation Professional Certificate",
    description: "American Negotiation Institute (ANI) credential in de-escalation and strategic resolution",
    category: "Credentials",
    href: "/certificates",
    keywords: ["negotiation", "ani", "communication", "de-escalation", "conflict"],
  },

  // Blog posts dynamic integration
  ...blogPosts.map((post) => ({
    id: `blog-${post.slug}`,
    title: post.title,
    description: post.excerpt,
    category: "Articles" as const,
    href: `/blog/${post.slug}`,
    keywords: [...post.tags, post.category],
  })),
]
