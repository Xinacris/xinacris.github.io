// One codebase, three builds. Both variables are set in the Dockerfile only:
//   xinacris.github.io         none set; the terminal is the /terminal page
//   mustafalieren.tr           VITE_TERMINAL_URL points to the terminal's own domain
//   terminal.mustafalieren.tr  VITE_MAIN_SITE_URL is set; the terminal is the only page

/** Canonical origin: xinacris.github.io serves the same pages and points here. */
export const SITE_ORIGIN = "https://mustafalieren.tr";

/** Canonical address of the terminal, whichever domain serves it. */
export const TERMINAL_ORIGIN = "https://terminal.mustafalieren.tr";

const mainSiteUrl: string = import.meta.env.VITE_MAIN_SITE_URL || "";

/** True in the build that only contains the terminal. */
export const isTerminalSite = mainSiteUrl !== "";

/** Where links to the terminal go. */
export const terminalUrl: string =
  import.meta.env.VITE_TERMINAL_URL || (isTerminalSite ? `${TERMINAL_ORIGIN}/` : "/terminal");

/** Link to a page of the main site, which is another domain in the terminal build. */
export const pageUrl = (path: string) => mainSiteUrl + path;
