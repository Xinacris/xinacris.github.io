import type { Segment, Tone } from "../../terminal/types";
import type { Entry } from "./useTerminal";

const toneClass: Record<Tone, string> = {
  default: "text-[#e8e5de]",
  muted: "text-[#888]",
  accent: "text-[#8fbf8f]",
  strong: "text-[#e8e5de] font-bold",
};

export function Prompt() {
  return (
    <>
      <span className="text-[#8fbf8f]">visitor@mustafalieren</span>
      <span className="text-[#888]">:~$ </span>
    </>
  );
}

function Text({ text, tone = "default", href }: Segment) {
  if (!href) return <span className={toneClass[tone]}>{text}</span>;
  const external = !href.startsWith("mailto:");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      // Important, because the global `a` rule in app.css is unlayered.
      className="underline! underline-offset-2 decoration-[#888]! hover:decoration-[#e8e5de]!"
    >
      {text}
    </a>
  );
}

export function TerminalEntry({ entry }: { entry: Entry }) {
  if (entry.kind === "input") {
    return (
      <div>
        <Prompt />
        {entry.text}
      </div>
    );
  }

  return entry.lines.map(({ label, labelWidth = 0, segments }, i) => (
    // The label is padded text with a hanging indent, not a column, so a copied
    // selection keeps each line in one piece.
    <div
      key={i}
      className="min-h-[1lh]"
      style={label && { paddingLeft: `${labelWidth}ch`, textIndent: `-${labelWidth}ch` }}
    >
      {label && <Text {...label} text={label.text.padEnd(labelWidth)} />}
      {segments.map((segment, j) => (
        <Text key={j} {...segment} />
      ))}
    </div>
  ));
}
