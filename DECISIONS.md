# Decisions

## Terminal portfolio (2026-12-24)

- **No shell syntax means arguments, not a special error.** `ls && whoami` runs `ls` with the
  argument `&&`, which `ls` rejects with its usage. `ls;whoami` is one unknown command name.
- **The phone number stays in `routes/home.tsx`**, outside `app/data/`, so the terminal cannot import it.
- **`contact` lists email and social links only**, not the website link shown on the home page.
- **Slugs drop the "Project" prefix**: `lumen` and `gungnir`.
- **Languages are printed by `skills`, references by `experience`**, since they have no command of their own.
- **History is kept in memory only.** It is lost on reload or when leaving `/terminal`.
- **`/terminal` has no `clientLoader`**, unlike the other routes, so its content is in the prerendered HTML.
- **The prompt sits outside the scrolling output**, so it stays visible while scrolling back.
  Below 640px the input gets its own line, because the prompt takes most of a 360px row.
- **`--terminal-height`** follows `visualViewport` while an on-screen keyboard is open, because `dvh` ignores it.
