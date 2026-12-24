import { references, workExperience } from "../data/experience";
import {
  education,
  email,
  facts,
  intro,
  languages,
  name,
  role,
  skillGroups,
  socials,
  technicalSkills,
} from "../data/profile";
import { portrait } from "../data/portrait";
import { projects, type Project } from "../data/projects";
import type { Command, CommandResult, Line, Segment, Tone } from "./types";

export const text = (value: string, tone?: Tone): Line => ({ segments: [{ text: value, tone }] });

const blank: Line = text("");
const heading = (value: string): Line => text(value, "strong");

export const row = (label: string, labelWidth: number, ...segments: Segment[]): Line => ({
  label: { text: label, tone: "accent" },
  labelWidth,
  segments,
});

const link = (href: string): Segment => ({ text: href.replace(/^https:\/\/(www\.)?|\/$/g, ""), href });

const statusTone = (status: string): Tone => (status === "live" ? "accent" : "muted");

/** Also printed when the terminal loads. */
export function welcome(): CommandResult {
  return {
    lines: [
      heading(name),
      text(role, "muted"),
      blank,
      ...intro.flatMap((paragraph) => [text(paragraph), blank]),
      text("Type 'help' to get started."),
    ],
    art: { rows: portrait, label: `ASCII portrait of ${name}` },
  };
}

const item = (value: string): Line => ({
  label: { text: "  -", tone: "muted" },
  labelWidth: 4,
  segments: [{ text: value }],
});

/** "* what @ where", the start of an entry in a timeline. */
const entry = (what: string, where: string, period: string): Line[] => [
  {
    label: { text: "*", tone: "accent" },
    labelWidth: 2,
    segments: [{ text: what, tone: "strong" }, { text: ` @ ${where}` }],
  },
  { label: { text: "" }, labelWidth: 2, segments: [{ text: period.replace("—", "->"), tone: "muted" }] },
];

export function about(): Line[] {
  return facts.map(([label, value]) => row(label, 9, { text: value }));
}

export function skills(): Line[] {
  const groups = new Map<string, string[]>();
  for (const skill of technicalSkills) {
    const group = skillGroups[skill];
    groups.set(group, [...(groups.get(group) ?? []), skill]);
  }
  const spoken = languages.map((l) => `${l.lang} (${l.level.toLowerCase()})`);
  return [
    ...[...groups].map(([group, members]) => row(`${group}/`, 13, { text: members.join("  ") })),
    row("spoken/", 13, { text: spoken.join("  ") }),
  ];
}

export function experience(): Line[] {
  return [
    ...workExperience.flatMap((job) => [
      ...entry(job.role, job.company, job.period),
      ...job.terminal.map(item),
      blank,
    ]),
    text("Ask them about me:", "muted"),
    ...references.map((r) => item(`${r.name} (${r.title})`)),
  ];
}

export function educationHistory(): Line[] {
  return education.flatMap((edu) => entry(edu.degree, edu.school, edu.period));
}

export function projectList(): Line[] {
  const width = Math.max(...projects.map((p) => p.slug.length)) + 2;
  return [
    ...projects.map((p) =>
      row(p.slug, width, { text: p.terminal.tagline }, { text: ` [${p.status}]`, tone: statusTone(p.status) }),
    ),
    blank,
    text("Type 'project <slug>' for details.", "muted"),
  ];
}

export function projectDetails(p: Project): Line[] {
  const field = (label: string, ...segments: Segment[]) => row(label, 8, ...segments);
  return [
    field("name", { text: p.name, tone: "strong" }),
    field("status", { text: p.status, tone: statusTone(p.status) }),
    field("stack", { text: p.stack.split(" · ").join(", ") }),
    field("about", { text: p.terminal.about }),
    ...(p.terminal.next ? [field("next", { text: p.terminal.next })] : []),
    field("link", p.url ? link(p.url) : { text: "no public link", tone: "muted" }),
    // Required attribution, so it is printed word for word.
    ...(p.credit ? [field("credit", { text: p.credit, tone: "muted" })] : []),
  ];
}

const socialLinks = (): Line[] =>
  Object.entries(socials).map(([label, url]) => row(label, 10, link(url)));

export function contact(): Line[] {
  return [row("email", 10, { text: email, href: `mailto:${email}` }), ...socialLinks()];
}

export function socialList(): Line[] {
  return [...socialLinks(), blank, text("Type 'open <name>' to open one, e.g. open github.", "muted")];
}

export function help(commands: readonly Command[]): Line[] {
  const width = Math.max(...commands.map((c) => c.usage.length)) + 1;
  const shortcuts = [
    ["Tab", "autocomplete"],
    ["Up / Down", "browse command history"],
    ["Ctrl + L", "clear the terminal"],
    ["Ctrl + C", "cancel the current line"],
  ];
  return [
    ...commands.map((c) => row(c.usage, width, { text: "- ", tone: "muted" }, { text: c.description })),
    blank,
    ...shortcuts.map(([keys, effect]) => row(keys, width, { text: "- ", tone: "muted" }, { text: effect })),
  ];
}
