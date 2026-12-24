export interface Project {
  /** ASCII id used by the terminal commands. */
  slug: string;
  name: string;
  stack: string;
  status: string;
  url?: string;
  description: string;
  note?: string;
  credit?: string;
}

export const projects: Project[] = [
  {
    slug: "aksama-ne-var",
    name: "Akşama Ne Var",
    stack: "Next.js · Supabase",
    status: "WIP",
    url: "https://aksama-ne-var.mustafalieren.tr/",
    description:
      "A dinner-decision app for couples and households. Swipe to match on meals together, turn the matches into a weekly plan, and share one shopping list, so \"what's for dinner?\" stops being a nightly debate",
    note: "Demo is live. A fully working version is in progress",
  },
  {
    slug: "whattowatch",
    name: "WhatToWatch",
    stack: "Next.js · TMDB API",
    status: "live",
    url: "https://whattowatch.mustafalieren.tr/",
    description:
      "Find something to watch tonight. Search movies, series and people, and see where each title streams in your region. For movie night, start a session, share the code, and everyone swipes the same stack; the app shows what you all liked. No accounts, no tracking",
    note: "Redesigned overlay and a reworked concept. Coming soon as an app",
    credit: "This product uses the TMDB API but is not endorsed or certified by TMDB.",
  },
  {
    slug: "lumen",
    name: "Project Lumen",
    stack: "React · Three.js · GSAP",
    status: "live",
    url: "https://projectlumenportfolio.netlify.app/",
    description:
      "Built a cinematic, scroll-driven portfolio for a fictional creative studio. A WebGL particle system (Three.js) powers the hero — 5,000+ particles animate on idle and respond to scroll progress in real time, with full mobile support. GSAP ScrollTrigger drives the project reveal sequence, synced frame-by-frame to scroll position. Content is fetched from a headless CMS REST API (Payload-style) with a static fallback that keeps the experience intact when the API is unavailable",
  },
  {
    slug: "dnd-character-creator",
    name: "D&D Character Creator",
    stack: "React · TS",
    status: "live",
    url: "https://xinnysdndcharacter.netlify.app/",
    description:
      "Bilingual (TR/EN) character builder for D&D 5e and 5.5e — models the full character sheet (ability scores, class and race modifiers, spell slots, proficiencies) entirely client-side with no backend. Characters persist in browser storage with export/import for backup. Built to turn a rule-dense, edge-case-heavy domain into a clean, fast character creation flow",
  },
  {
    slug: "job-board-aggregator",
    name: "Job Board Aggregator",
    stack: "Python · Playwright · n8n",
    status: "WIP",
    url: undefined,
    description:
      "Automated job-scraping pipeline pulling listings from 4 sources — RemoteOK, Arbeitnow, Himalayas, and Remotive. Started as an async Python + Playwright scraper with a Supabase backend and Next.js frontend, then rebuilt as a fully automated n8n workflow: filters by role and keyword, deduplicates against previous runs, and pushes live matches straight to Telegram — effectively automating my own job search",
  },
  {
    slug: "gungnir",
    name: "Project Gungnir",
    stack: "React",
    status: "WIP",
    url: "https://gungnir.netlify.app/",
    description:
      "Mobile idle game with a deep passive skill tree and near-infinite build combinations — independently designing all game systems, UI, and progression loops",
  },
];
