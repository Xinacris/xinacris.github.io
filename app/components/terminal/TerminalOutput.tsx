import { useSyncExternalStore } from "react";
import { isTerminalSite } from "../../site";
import type { Line, Segment, Tone } from "../../terminal/types";
import type { Entry } from "./useTerminal";

const toneClass: Record<Tone, string> = {
  default: "text-[#e8e5de]",
  muted: "text-[#888]",
  accent: "text-[#8fbf8f]",
  strong: "text-[#e8e5de] font-bold",
};

// Prerendered HTML is shared by every domain, so it uses the canonical one and
// the browser swaps in the domain the visitor is actually on.
const subscribe = () => () => {};
const useHost = () =>
  useSyncExternalStore(
    subscribe,
    () => window.location.hostname,
    () => (isTerminalSite ? "terminal.mustafalieren.tr" : "mustafalieren.tr"),
  );

export function Prompt() {
  const host = useHost();
  return (
    <>
      <span className="text-[#8fbf8f]">visitor@{host}</span>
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

  if (!entry.art) return <Lines lines={entry.lines} />;

  return (
    <div className="flex flex-col-reverse sm:flex-row sm:items-start sm:justify-between gap-x-8 gap-y-3 py-3">
      <div className="min-w-0 max-w-[72ch]">
        <Lines lines={entry.lines} />
      </div>
      <pre
        role="img"
        aria-label={entry.art.label}
        className="shrink-0 self-end sm:self-auto font-sans text-[5px] sm:text-[7px] leading-none"
      >
        {entry.art.rows.join("\n")}
      </pre>
    </div>
  );
}

function Lines({ lines }: { lines: Line[] }) {
  return lines.map(({ label, labelWidth = 0, segments }, i) => (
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
