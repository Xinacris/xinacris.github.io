import { cvUrl, socials } from "../data/profile";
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
  { name: "help", usage: "help", description: "List available commands", run: () => print(help()) },
  { name: "whoami", usage: "whoami", description: "Name, role and availability", run: () => print(output.whoami()) },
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

function help(): Line[] {
  const width = Math.max(...commandList.map((c) => c.usage.length)) + 2;
  return commandList.map((c) => output.row(c.usage, width, { text: c.description }));
}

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

  const [arg, extra] = parsed.args;
  if (!command.arg) {
    return arg === undefined ? command.run("", context) : usageError(command, `unexpected argument '${arg}'`);
  }
  if (arg === undefined) return usageError(command, `missing ${command.arg.label}`);
  if (!command.arg.values.includes(arg)) return usageError(command, `unknown ${command.arg.label} '${arg}'`);
  if (extra !== undefined) return usageError(command, `unexpected argument '${extra}'`);
  return command.run(arg, context);
}
