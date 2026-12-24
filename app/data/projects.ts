import { terminalUrl } from "../site";

export interface Project {
  /** ASCII id used by the terminal commands. */
  slug: string;
  /** The terminal's own wording. Keep the facts in line with the fields below. */
  terminal: { tagline: string; about: string; next?: string };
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
    slug: "terminal",
    terminal: {
      tagline: "you're looking at it",
      about:
        "This terminal. It only knows a fixed list of commands, so nothing you type is ever executed. No terminal library, just React and Tailwind, and the portrait is made from my avatar.",
    },
    name: "Terminal Portfolio",
    stack: "React · TypeScript · Tailwind CSS",
    status: "live",
    url: terminalUrl,
    description:
      "This portfolio as a working terminal. Type commands to read about me, browse projects and open links, with command history, Tab completion and an ASCII portrait. Written from scratch without a terminal library, with a layout for phones too",
  },
  {
    slug: "aksama-ne-var",
    terminal: {
      tagline: "settle what's for dinner, together",
      about: "You and your household swipe on meals, your matches become the week's plan, and everyone shares one shopping list.",
      next: "The demo is up; I'm still working on the full version.",
    },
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
    terminal: {
      tagline: "find something everyone wants to watch",
      about: "Look up movies, series and people and see where they stream in your region. On movie night, share a code, swipe through the same titles and see what everyone liked. Nobody needs an account, and nothing is tracked.",
      next: "New overlay and concept are done. An app is on the way.",
    },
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
    terminal: {
      tagline: "scroll-driven site for a made-up studio",
      about: "A portfolio for a studio that doesn't exist. Over 5,000 WebGL particles react as you scroll, GSAP keeps the project reveals in step, and the content comes from a headless CMS, with a fallback for when its API is down.",
    },
    name: "Project Lumen",
    stack: "React · Three.js · GSAP",
    status: "live",
    url: "https://projectlumenportfolio.netlify.app/",
    description:
      "Built a cinematic, scroll-driven portfolio for a fictional creative studio. A WebGL particle system (Three.js) powers the hero — 5,000+ particles animate on idle and respond to scroll progress in real time, with full mobile support. GSAP ScrollTrigger drives the project reveal sequence, synced frame-by-frame to scroll position. Content is fetched from a headless CMS REST API (Payload-style) with a static fallback that keeps the experience intact when the API is unavailable",
  },
  {
    slug: "dnd-character-creator",
    terminal: {
      tagline: "D&D characters in Turkish or English",
      about: "Covers the full 5e and 5.5e character sheet, from ability scores to spell slots, right in the browser. There is no backend: characters are saved locally, and you can export or import them as a backup.",
    },
    name: "D&D Character Creator",
    stack: "React · TS",
    status: "live",
    url: "https://xinnysdndcharacter.netlify.app/",
    description:
      "Bilingual (TR/EN) character builder for D&D 5e and 5.5e — models the full character sheet (ability scores, class and race modifiers, spell slots, proficiencies) entirely client-side with no backend. Characters persist in browser storage with export/import for backup. Built to turn a rule-dense, edge-case-heavy domain into a clean, fast character creation flow",
  },
  {
    slug: "job-board-aggregator",
    terminal: {
      tagline: "sends me matching jobs on Telegram",
      about: "Collects listings from RemoteOK, Arbeitnow, Himalayas and Remotive, filters them, drops the ones it has already seen and messages me the rest. It began as a Python + Playwright scraper and is now an n8n workflow.",
    },
    name: "Job Board Aggregator",
    stack: "Python · Playwright · n8n",
    status: "WIP",
    url: undefined,
    description:
      "Automated job-scraping pipeline pulling listings from 4 sources — RemoteOK, Arbeitnow, Himalayas, and Remotive. Started as an async Python + Playwright scraper with a Supabase backend and Next.js frontend, then rebuilt as a fully automated n8n workflow: filters by role and keyword, deduplicates against previous runs, and pushes live matches straight to Telegram — effectively automating my own job search",
  },
  {
    slug: "gungnir",
    terminal: {
      tagline: "mobile idle game with a deep skill tree",
      about: "An idle game for phones with a passive skill tree and close to endless builds. I design all of it myself: systems, interface and progression.",
    },
    name: "Project Gungnir",
    stack: "React",
    status: "WIP",
    url: "https://gungnir.netlify.app/",
    description:
      "Mobile idle game with a deep passive skill tree and near-infinite build combinations — independently designing all game systems, UI, and progression loops",
  },
];
