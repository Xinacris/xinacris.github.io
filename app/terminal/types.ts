export type Tone = "default" | "muted" | "accent" | "strong";

/** A run of text. `href` turns it into a link; the text is never parsed. */
export interface Segment {
  text: string;
  tone?: Tone;
  href?: string;
}

export interface Line {
  /** Left column, `labelWidth` characters wide, so wrapped text stays aligned. */
  label?: Segment;
  labelWidth?: number;
  segments: Segment[];
}

export interface Art {
  rows: readonly string[];
  label: string;
}

/** Side effects are described here and carried out by the UI. */
export type Action =
  | { type: "clear" }
  | { type: "open"; url: string }
  | { type: "mail"; url: string }
  | { type: "navigate"; to: string };

export interface CommandResult {
  lines: Line[];
  /** ASCII art shown to the right of the lines, or above them on small screens. */
  art?: Art;
  action?: Action;
}

export interface CommandContext {
  /** Every command entered so far, including the one that is running. */
  history: readonly string[];
}

export interface Command {
  name: string;
  usage: string;
  description: string;
  /** Set when the command takes exactly one argument from a fixed list. */
  arg?: { label: string; values: readonly string[] };
  /** Set when everything after the name is passed on exactly as typed. */
  freeText?: true;
  /** With `arg` set, the argument is always one of its values: `execute` validates it first. */
  run: (arg: string, context: CommandContext) => CommandResult;
}
