import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import { Prompt, TerminalEntry } from "./TerminalOutput";
import { useKeyboardHeight } from "./useKeyboardHeight";
import { useTerminal } from "./useTerminal";

const quickCommands = ["help", "about", "projects", "experience", "contact"];

export default function Terminal() {
  const terminal = useTerminal();
  const { entries, value } = terminal;
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [focused, setFocused] = useState(false);
  const [selection, setSelection] = useState({ start: 0, end: 0 });

  useKeyboardHeight();

  // Start typing right away with a mouse; on touch this would pop up the keyboard.
  useEffect(() => {
    // Keep what was typed before the scripts loaded.
    if (inputRef.current?.value) terminal.edit(inputRef.current.value);
    if (window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
  }, []);

  // Not on load: the introduction should be read from the top.
  const loaded = useRef(false);
  useLayoutEffect(() => {
    const output = outputRef.current;
    if (loaded.current && output) output.scrollTop = output.scrollHeight;
    loaded.current = true;
  }, [entries]);

  // The native caret is hidden, so the drawn cursor has to follow the input's
  // caret and its horizontal scroll.
  function syncCursor() {
    const input = inputRef.current;
    if (!input) return;
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? start;
    setSelection((s) => (s.start === start && s.end === end ? s : { start, end }));
    if (cursorRef.current) cursorRef.current.style.transform = `translateX(${-input.scrollLeft}px)`;
  }
  useLayoutEffect(syncCursor, [value, selection]);

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;
    const input = event.currentTarget;
    const ctrlOnly = event.ctrlKey && !event.shiftKey && !event.altKey && !event.metaKey;
    const plain = !event.ctrlKey && !event.shiftKey && !event.altKey && !event.metaKey;

    if (plain && event.key === "ArrowUp") {
      event.preventDefault();
      terminal.previous();
    } else if (plain && event.key === "ArrowDown") {
      event.preventDefault();
      terminal.next();
    } else if (plain && event.key === "Tab" && value.trim() !== "") {
      event.preventDefault();
      terminal.autocomplete();
    } else if (ctrlOnly && event.key.toLowerCase() === "l") {
      event.preventDefault();
      terminal.clear();
    } else if (ctrlOnly && event.key.toLowerCase() === "c") {
      const hasSelection =
        input.selectionStart !== input.selectionEnd || !!window.getSelection()?.toString();
      if (hasSelection) return;
      event.preventDefault();
      terminal.cancel();
    }
  }

  function focusInput(event: MouseEvent<HTMLElement>) {
    if ((event.target as Element).closest("a, button, input")) return;
    if (window.getSelection()?.toString()) return;
    inputRef.current?.focus({ preventScroll: true });
  }

  const showCursor = selection.start === selection.end;

  return (
    <main
      onClick={focusInput}
      className="h-full flex flex-col text-sm leading-relaxed text-[#e8e5de]"
    >
      <h1 className="sr-only">Terminal</h1>

      <div
        ref={outputRef}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        tabIndex={0}
        className="min-h-0 overflow-y-auto px-4 sm:px-6 pt-4 whitespace-pre-wrap wrap-anywhere [scrollbar-color:#3c3d41_transparent] focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-[#888]"
      >
        {entries.map((entry, i) => (
          <TerminalEntry key={i} entry={entry} />
        ))}
      </div>

      {/* On small screens the input gets its own line, so there is room to type. */}
      <form
        // Outside a <dialog> this makes the native submit do nothing, so pressing Enter
        // before the scripts have loaded does not reload the page.
        method="dialog"
        onSubmit={(event) => {
          event.preventDefault();
          terminal.submit();
        }}
        className="shrink-0 flex flex-wrap items-baseline px-4 sm:px-6 pb-4"
      >
        <span aria-hidden="true" className="whitespace-pre">
          <Prompt />
        </span>
        <label htmlFor="terminal-input" className="sr-only">
          Terminal command
        </label>
        <div className="relative basis-full sm:basis-0 grow min-w-0 text-base sm:pointer-fine:text-sm">
          <input
            ref={inputRef}
            id="terminal-input"
            type="text"
            value={value}
            onChange={(event) => terminal.edit(event.target.value)}
            onKeyDown={handleKeyDown}
            onSelect={syncCursor}
            onScroll={syncCursor}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            autoCapitalize="none"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="go"
            className="block w-full bg-transparent p-0 pr-[1ch] caret-transparent outline-none selection:bg-[#3c3d41]"
          />
          {showCursor && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden whitespace-pre">
              <div ref={cursorRef} className="w-max">
                <span className="invisible">{value.slice(0, selection.start)}</span>
                {/* The key restarts the blink, so the cursor is solid while typing. */}
                <span
                  key={`${selection.start}:${value}`}
                  className={focused ? "terminal-cursor" : "outline-1 -outline-offset-1 outline-[#888] text-transparent"}
                >
                  {value[selection.start] ?? " "}
                </span>
              </div>
            </div>
          )}
        </div>
      </form>

      <div className="sm:hidden shrink-0 mt-auto flex flex-wrap gap-2 border-t border-[#3c3d41] bg-[#27282c] px-4 py-2">
        {quickCommands.map((command) => (
          <button
            key={command}
            type="button"
            // Keep focus where it is, so the on-screen keyboard neither opens nor closes.
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => terminal.run(command)}
            className="border border-[#3c3d41] px-2.5 py-1.5 text-xs text-[#e8e5de]"
          >
            {command}
          </button>
        ))}
      </div>
    </main>
  );
}
