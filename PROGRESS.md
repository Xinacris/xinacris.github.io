# Progress

## Terminal portfolio (`feat/terminal-portfolio`, 2026-12-24)

- [x] Site content moved to `app/data/`; the pages and the terminal both import it.
      Verified: `/`, `/about`, `/experience`, `/projects` have identical DOM and pixels
      (nav excluded) at 1280px and 360px, compared with the build from `master`.
- [x] Terminal core in `app/terminal/`: registry, parser, completion. No DOM access.
- [x] `/terminal` route, UI, and "Terminal" link in the desktop and mobile nav.
      Verified in headless Chromium: every command, invalid input, keyboard, selection, 360px layout.
- [x] The welcome screen shows an ASCII portrait; the prompt shows the current domain; added `welcome`, `socials`, `email`, `echo`, `pwd`.
- [ ] Try the on-screen keyboard on a real iPhone and Android phone.
- [ ] Merge to `master` (needs explicit approval; it deploys both sites).
