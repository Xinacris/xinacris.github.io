# Decisions

## Terminal portfolio (2026-12-24)

- **No shell syntax means arguments, not a special error.** `ls && whoami` runs `ls` with the
  argument `&&`, which `ls` rejects with its usage. `ls;whoami` is one unknown command name.
- **The phone number stays in `routes/home.tsx`**, outside `app/data/`, so the terminal cannot import it.
- **`contact` lists email and social links only**, not the website link shown on the home page.
- **`whoami` prints `visitor`**, the user in the prompt. `welcome` introduces me instead;
  availability is in the summary printed by `about`.
- **The prompt shows the domain being visited** (`location.hostname`). Prerendered HTML has `mustafalieren.tr`.
- **The welcome portrait is static text** in `app/data/portrait.ts`, generated once from
  `public/assets/avatar.png`. If the avatar changes, regenerate it.
- **`welcome`, `socials`, `email`, `echo`, `pwd` and the help layout** follow terminal.satnaing.dev.
  `echo` is the only command that takes free text; it is still rendered as text only.
- **The terminal has its own wording and layout** instead of repeating the pages. The short texts sit next
  to the originals in `app/data/` and state the same facts. The TMDB credit is printed word for word.
- **Slugs drop the "Project" prefix**: `lumen` and `gungnir`.
- **Languages are printed by `skills`, references by `experience`**, since they have no command of their own.
- **History is kept in memory only.** It is lost on reload or when leaving `/terminal`.
- **`/terminal` has no `clientLoader`**, unlike the other routes, so its content is in the prerendered HTML.
- **The prompt sits outside the scrolling output**, so it stays visible while scrolling back.
  Below 640px the input gets its own line, because the prompt takes most of a 360px row.
- **The terminal is linked from the home page, not the header.** The link is chosen at build time (`app/site.ts`):
  `/terminal` on xinacris.github.io, `terminal.mustafalieren.tr` on mustafalieren.tr. No redirects between domains.
- **`terminal.mustafalieren.tr` is a second build** with the terminal at `/`, served by the same container;
  `nginx.conf` picks the folder by host name.
- **`--terminal-height`** follows `visualViewport` while an on-screen keyboard is open, because `dvh` ignores it.
