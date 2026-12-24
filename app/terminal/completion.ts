import { normalize } from "./parser";
import { commands } from "./registry";

export interface Completion {
  /** The input with as much filled in as is unambiguous. */
  value: string;
  /** All candidates when there is more than one, otherwise empty. */
  matches: string[];
}

function commonPrefix(words: string[]): string {
  let prefix = words[0] ?? "";
  for (const word of words) {
    while (!word.startsWith(prefix)) prefix = prefix.slice(0, -1);
  }
  return prefix;
}

/** Completes the command name, or the argument of a command that takes one. */
export function complete(input: string): Completion {
  const words = input.trimStart().split(/\s+/);
  const current = normalize(words[words.length - 1]);
  const command = commands.get(normalize(words[0]));

  let candidates: readonly string[] = [];
  if (words.length === 1) candidates = [...commands.keys()];
  else if (words.length === 2) candidates = command?.arg?.values ?? [];

  const matches = candidates.filter((c) => c.startsWith(current));
  if (matches.length === 0) return { value: input, matches: [] };

  const head = words.length === 2 ? `${normalize(words[0])} ` : "";
  if (matches.length > 1) return { value: head + commonPrefix(matches), matches };

  const match = words.length === 1 ? commands.get(matches[0]) : undefined;
  const takesArg = match?.arg || match?.freeText;
  return { value: head + matches[0] + (takesArg ? " " : ""), matches: [] };
}
