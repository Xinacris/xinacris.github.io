export interface ParsedInput {
  name: string;
  args: string[];
}

/** Lowercase for lookup. Turkish keyboards produce İ and ı where i is meant. */
export function normalize(text: string): string {
  return text.normalize("NFC").replace(/[İı]/g, "i").toLowerCase();
}

/** Split on whitespace only: pipes, &&, ; and redirects have no meaning here. */
export function parse(input: string): ParsedInput | null {
  const [name, ...args] = normalize(input).split(/\s+/).filter(Boolean);
  return name === undefined ? null : { name, args };
}
