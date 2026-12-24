# Progress

## Terminal portfolio (`feat/terminal-portfolio`, 2026-12-24)

- [x] Site content moved to `app/data/`; the pages and the terminal both import it.
      Verified: `/`, `/about`, `/experience`, `/projects` have identical DOM and pixels
      (nav excluded) at 1280px and 360px, compared with the build from `master`.
- [x] Terminal core in `app/terminal/`: registry, parser, completion. No DOM access.
- [x] `/terminal` route and UI, linked from the home page.
      Verified in headless Chromium: every command, invalid input, keyboard, selection, 360px layout.
- [x] The welcome screen shows an ASCII portrait; the prompt shows the current domain; added `welcome`, `socials`, `email`, `echo`, `pwd`.
- [ ] Try the on-screen keyboard on a real iPhone and Android phone.
- [x] Merged to `master` with approval (2026-12-24).
- [x] `terminal.mustafalieren.tr` added to the Coolify app (domain + custom labels), and linked from mustafalieren.tr.
