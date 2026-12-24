import { type RouteConfig, index, route } from "@react-router/dev/routes";

// The terminal.mustafalieren.tr build has the terminal at "/" and nothing else.
const terminalSite = [index("routes/terminal.tsx")];

const mainSite = [
    index("routes/home.tsx"),
    route("about", "routes/about.tsx"),
    route("experience", "routes/experience.tsx"),
    route("projects", "routes/projects.tsx"),
    route("terminal", "routes/terminal.tsx"),
];

export default (process.env.VITE_MAIN_SITE_URL ? terminalSite : mainSite) satisfies RouteConfig;
