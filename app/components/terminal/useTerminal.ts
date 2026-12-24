import { useState } from "react";
import { useNavigate } from "react-router";
import { complete } from "../../terminal/completion";
import { parse } from "../../terminal/parser";
import { welcome } from "../../terminal/output";
import { execute } from "../../terminal/registry";
import type { Action, Art, Line } from "../../terminal/types";

export type Entry = { kind: "input"; text: string } | { kind: "output"; lines: Line[]; art?: Art };

export function useTerminal() {
  const navigate = useNavigate();
  const [entries, setEntries] = useState<Entry[]>([{ kind: "output", ...welcome() }]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  // Position in history while browsing it; null means the draft is being edited.
  const [position, setPosition] = useState<number | null>(null);
  const [draft, setDraft] = useState("");

  const print = (...added: Entry[]) => setEntries((current) => [...current, ...added]);

  function perform(action: Action) {
    switch (action.type) {
      case "clear":
        return setEntries([]);
      case "open":
        window.open(action.url, "_blank", "noopener,noreferrer");
        return;
      case "mail":
        window.location.assign(action.url);
        return;
      case "navigate":
        // The terminal build leaves for another domain, which the router cannot do.
        if (action.to.startsWith("/")) navigate(action.to);
        else window.location.assign(action.to);
    }
  }

  function run(input: string) {
    if (!parse(input)) return print({ kind: "input", text: "" });

    const nextHistory = [...history, input.trim()];
    setHistory(nextHistory);
    const { lines, art, action } = execute(input, { history: nextHistory });
    print({ kind: "input", text: input }, { kind: "output", lines, art });
    if (action) perform(action);
  }

  function edit(next: string) {
    setValue(next);
    setPosition(null);
  }

  function submit() {
    run(value);
    edit("");
  }

  function cancel() {
    print({ kind: "input", text: `${value}^C` });
    edit("");
  }

  function previous() {
    if (history.length === 0 || position === 0) return;
    if (position === null) setDraft(value);
    const next = (position ?? history.length) - 1;
    setPosition(next);
    setValue(history[next]);
  }

  function next() {
    if (position === null) return;
    if (position === history.length - 1) return edit(draft);
    setPosition(position + 1);
    setValue(history[position + 1]);
  }

  function autocomplete() {
    const completion = complete(value);
    if (completion.matches.length > 0) {
      print(
        { kind: "input", text: value },
        { kind: "output", lines: [{ segments: [{ text: completion.matches.join("  ") }] }] },
      );
    }
    if (completion.value !== value) edit(completion.value);
  }

  return {
    entries,
    value,
    edit,
    run,
    submit,
    cancel,
    previous,
    next,
    autocomplete,
    clear: () => setEntries([]),
  };
}
