import { references, workExperience } from "../data/experience";
import {
  availability,
  bio,
  education,
  email,
  info,
  languages,
  name,
  role,
  socials,
  summary,
  technicalSkills,
} from "../data/profile";
import { portrait } from "../data/portrait";
import { projects, type Project } from "../data/projects";
import type { Art, Command, CommandResult, Line, Segment, Tone } from "./types";

export const text = (value: string, tone?: Tone): Line => ({ segments: [{ text: value, tone }] });

const blank: Line = text("");
const heading = (value: string): Line => text(value, "strong");

const bullet = (...segments: Segment[]): Line => ({
  label: { text: ">", tone: "muted" },
  labelWidth: 2,
  segments,
});

export const row = (label: string, labelWidth: number, ...segments: Segment[]): Line => ({
  label: { text: label, tone: "accent" },
  labelWidth,
  segments,
});

const link = (href: string): Segment => ({ text: href.replace(/^https:\/\/(www\.)?|\/$/g, ""), href });

const statusTone = (status: string): Tone => (status === "live" ? "accent" : "muted");

const intro = (): Line[] => [
  heading(name),
  text(role),
  ...availability.map((item) => bullet({ text: item })),
];

const art: Art = { rows: portrait, label: `ASCII portrait of ${name}` };

export function whoami(): CommandResult {
  return { lines: intro(), art };
}

/** Same as `whoami`, plus the greeting. Also printed when the terminal loads. */
export function welcome(): CommandResult {
  return {
    lines: [
      ...intro(),
      blank,
      text(`Welcome to ${name}'s portfolio terminal.`),
      text("Type 'help' to get started."),
    ],
    art,
  };
}

export function about(): Line[] {
  return [
    ...bio.flatMap((paragraph) => [text(paragraph), blank]),
    heading("Executive Summary"),
    ...summary.map((item) => bullet({ text: item })),
    blank,
    heading("Information"),
    ...info.map((item) => bullet({ text: item })),
  ];
}

export function skills(): Line[] {
  return [
    heading("Technical Skills"),
    text(technicalSkills.join(", ")),
    blank,
    heading("Languages"),
    ...languages.map((l) => bullet({ text: `${l.lang} ` }, { text: `(${l.level})`, tone: "muted" })),
  ];
}

export function experience(): Line[] {
  return [
    ...workExperience.flatMap((job) => [
      { segments: [{ text: job.company, tone: "strong" }, { text: `  ${job.role}` }] } satisfies Line,
      text(job.period, "muted"),
      ...job.bullets.map((item) => bullet({ text: item })),
      blank,
    ]),
    heading("References"),
    ...references.map((r) => bullet({ text: r.name }, { text: ` — ${r.title}`, tone: "muted" })),
  ];
}

export function educationHistory(): Line[] {
  return education.flatMap((edu, i) => [
    ...(i > 0 ? [blank] : []),
    heading(edu.degree),
    text(edu.school),
    text(edu.period, "muted"),
  ]);
}

export function projectList(): Line[] {
  const width = Math.max(...projects.map((p) => p.slug.length)) + 2;
  return [
    ...projects.map((p) =>
      row(p.slug, width, { text: p.name }, { text: ` [${p.status}]`, tone: statusTone(p.status) }),
    ),
    blank,
    text("Type 'project <slug>' for details.", "muted"),
  ];
}

export function projectDetails(p: Project): Line[] {
  return [
    {
      segments: [
        { text: p.name, tone: "strong" },
        { text: ` [${p.status}]`, tone: statusTone(p.status) },
      ],
    },
    text(p.stack, "muted"),
    text(p.description),
    ...(p.note ? [text(p.note, "muted")] : []),
    ...(p.credit ? [text(p.credit, "muted")] : []),
    p.url ? { segments: [link(p.url)] } : text("No public link.", "muted"),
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
