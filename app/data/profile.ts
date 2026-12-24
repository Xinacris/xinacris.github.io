// Shared by the pages and the terminal. The phone number is deliberately not here:
// it is shown on the home page only and must never reach the terminal.

export const name = "Mustafa Ali Eren";
export const role = "Frontend Developer";
export const email = "mustafalieren@proton.me";
export const cvUrl = "/Mustafa-Ali-Eren-May26.pdf";

export const socials = {
  github: "https://github.com/Xinacris",
  linkedin: "https://www.linkedin.com/in/mustafa-ali-eren-1b3674167/",
  x: "https://twitter.com/zehirlibrowni",
};

export const summary = [
  "3 years of production frontend experience shipping React + TypeScript across 3 distinct fintech products at one of Turkey's top digital payment platforms",
  "Contributed to a shared UI component library used across 3 products — building reusable React + TypeScript components that reduced duplication and kept UI consistent at scale",
  "Available immediately; open to remote or Istanbul-based roles",
];

export const info = [
  "born in 1999, balikesir, turkey",
  "xinacris.github.io",
  "completed mandatory military service in the Republic of Turkey",
];

export const bio = [
  "I studied at Balıkesir University and participated in the Erasmus programme, spending one semester at Politechnika Czestochowska in Czestochowa, Poland.",
  "I also like cooking a lot — if you have an interesting recipe, send it my way. All my friends are in love with my food; their words, not mine.",
];

/** Terminal welcome text. Every claim here is also on the pages of the site. */
export const intro = [
  "Hi, I'm a frontend developer from Balıkesir, Turkey. I work with React and TypeScript, mostly on reusable, strictly typed UI components.",
  "I started at Papara as an intern, became a full-time engineer within 8 months, and helped build the component library shared by 3 of its products.",
  "My own projects include a dinner-decision app for couples, a movie-night picker, a D&D character creator and a mobile idle game.",
  "I also cook a lot, and I'm always up for a new recipe.",
];

/** The terminal's own wording of the bio, summary and information above. */
export const facts = [
  ["born", "1999, in Balıkesir, Turkey"],
  ["studied", "Computer Science at Balıkesir University, with an Erasmus semester in Czestochowa, Poland"],
  ["worked", "3 years of React and TypeScript in production, across 3 products at Papara"],
  ["served", "military service in Turkey, done"],
  ["cooks", "a lot. My friends love it, or so they tell me"],
  ["free", "to start now, remotely or in Istanbul"],
] as const;

export const technicalSkills = [
  "React", "Angular", "JavaScript", "TypeScript",
  "Tailwind CSS", "Git", "Storybook", "Next.js",
  "React Native", "Python", "Supabase",
] as const;

/** Groups for the terminal. Adding a skill above without a group is a type error. */
export const skillGroups: Record<(typeof technicalSkills)[number], string> = {
  React: "frameworks",
  Angular: "frameworks",
  JavaScript: "code",
  TypeScript: "code",
  "Tailwind CSS": "styling",
  Git: "tools",
  Storybook: "tools",
  "Next.js": "frameworks",
  "React Native": "frameworks",
  Python: "code",
  Supabase: "backend",
};

export const education = [
  {
    degree: "Bachelor of Computer Science",
    school: "Balikesir University",
    period: "Sept 2017 — July 2023",
  },
  {
    degree: "Erasmus Exchange Program",
    school: "Politechnika Czestochowska, Poland",
    period: "Oct 2021 — Feb 2022",
  },
];

export const languages = [
  { lang: "English", level: "Advanced" },
  { lang: "Turkish", level: "Native" },
];

export const availability = [
  "Available immediately",
  "Remote-first",
  "Open to Istanbul relocation",
];
