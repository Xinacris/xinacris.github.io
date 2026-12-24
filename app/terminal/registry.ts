import { portrait } from "../data/portrait";
import { cvUrl, email, name, socials } from "../data/profile";
import { projects } from "../data/projects";
import * as output from "./output";
import { parse } from "./parser";
import type { Command, CommandContext, CommandResult, Line } from "./types";

// Lookups go through Maps, never plain objects, so inputs like "constructor"
// or "__proto__" cannot reach anything inherited.

const print = (lines: Line[]): CommandResult => ({ lines });

/** `ls` and `cat` read this list; each file prints through its command's function. */
const files = new Map<string, () => Line[]>([
  ["about.txt", output.about],
  ["skills.txt", output.skills],
  ["experience.txt", output.experience],
  ["education.txt", output.educationHistory],
  ["projects.txt", output.projectList],
  ["contact.txt", output.contact],
]);

const projectsBySlug = new Map(projects.map((p) => [p.slug, p]));

const openTargets = new Map<string, string | undefined>([
  ...projects.map((p) => [p.slug, p.url] as const),
  ...Object.entries(socials),
  ["cv", cvUrl],
]);

const commandList: Command[] = [
  { name: "help", usage: "help", description: "List available commands", run: () => print(output.help(commandList)) },
  { name: "welcome", usage: "welcome", description: "Show the welcome message", run: () => print(output.welcome()) },
  {
    name: "whoami",
    usage: "whoami",
    description: "Name, role and availability",
    run: () => ({ lines: output.whoami(), art: { rows: portrait, label: `ASCII portrait of ${name}` } }),
  },
  { name: "about", usage: "about", description: "Background and summary", run: () => print(output.about()) },
  { name: "skills", usage: "skills", description: "Technical skills and languages", run: () => print(output.skills()) },
  { name: "experience", usage: "experience", description: "Work history and references", run: () => print(output.experience()) },
  { name: "education", usage: "education", description: "Degrees and exchange program", run: () => print(output.educationHistory()) },
  { name: "projects", usage: "projects", description: "List projects", run: () => print(output.projectList()) },
  {
    name: "project",
    usage: "project <slug>",
    description: "Details of one project",
    arg: { label: "slug", values: [...projectsBySlug.keys()] },
    run: (slug) => {
      const project = projectsBySlug.get(slug);
      return print(project ? output.projectDetails(project) : []);
    },
  },
  { name: "contact", usage: "contact", description: "Email and social links", run: () => print(output.contact()) },
  { name: "socials", usage: "socials", description: "Social accounts", run: () => print(output.socialList()) },
  {
    name: "email",
    usage: "email",
    description: "Send me an email",
    run: () => {
      const url = `mailto:${email}`;
      return {
        lines: [{ segments: [{ text: "Opening your mail app: " }, { text: email, href: url }] }],
        action: { type: "mail", url },
      };
    },
  },
  {
    name: "open",
    usage: "open <target>",
    description: "Open a project, profile or CV in a new tab",
    arg: { label: "target", values: [...openTargets.keys()] },
    run: (target) => {
      const url = openTargets.get(target);
      if (!url) return print([output.text(`open: ${target} has no public link.`)]);
      // The link is printed too, in case the browser blocks the new tab.
      return {
        lines: [{ segments: [{ text: `Opening ${target}: ` }, { text: url, href: url }] }],
        action: { type: "open", url },
      };
    },
  },
  {
    name: "ls",
    usage: "ls",
    description: "List files",
    run: () => print([...files.keys()].map((file) => output.text(file))),
  },
  {
    name: "cat",
    usage: "cat <file>",
    description: "Print a file",
    arg: { label: "file", values: [...files.keys()] },
    run: (file) => print(files.get(file)?.() ?? []),
  },
  { name: "pwd", usage: "pwd", description: "Print the working directory", run: () => print([output.text("/home/visitor")]) },
  { name: "echo", usage: "echo <text>", description: "Print the given text", freeText: true, run: (value) => print([output.text(value)]) },
  {
    name: "history",
    usage: "history",
    description: "Commands entered in this session",
    run: (_, { history }) =>
      print(
        history.map((entry, i) => ({
          label: { text: String(i + 1), tone: "muted" },
          labelWidth: 5,
          segments: [{ text: entry }],
        })),
      ),
  },
  { name: "clear", usage: "clear", description: "Clear the screen", run: () => ({ lines: [], action: { type: "clear" } }) },
  { name: "exit", usage: "exit", description: "Go back to the home page", run: () => ({ lines: [], action: { type: "navigate", to: "/" } }) },
];

export const commands: ReadonlyMap<string, Command> = new Map(commandList.map((c) => [c.name, c]));

function usageError(command: Command, problem: string): CommandResult {
  return print([
    output.text(`${command.name}: ${problem}`),
    output.text(`usage: ${command.usage}`, "muted"),
    ...(command.arg ? [output.text(`valid values: ${command.arg.values.join(", ")}`, "muted")] : []),
  ]);
}

export function execute(input: string, context: CommandContext): CommandResult {
  const parsed = parse(input);
  if (!parsed) return print([]);

  const command = commands.get(parsed.name);
  if (!command) {
    return print([
      output.text(`command not found: ${input.trim()}. Type 'help' to see available commands.`),
    ]);
  }

  if (command.freeText) return command.run(input.trim().replace(/^\S+\s*/, ""), context);

  const [arg, extra] = parsed.args;
  if (!command.arg) {
    return arg === undefined ? command.run("", context) : usageError(command, `unexpected argument '${arg}'`);
  }
  if (arg === undefined) return usageError(command, `missing ${command.arg.label}`);
  if (!command.arg.values.includes(arg)) return usageError(command, `unknown ${command.arg.label} '${arg}'`);
  if (extra !== undefined) return usageError(command, `unexpected argument '${extra}'`);
  return command.run(arg, context);
}
