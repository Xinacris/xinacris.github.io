import type { Route } from "./+types/terminal";
import Terminal from "../components/terminal/Terminal";

export const meta: Route.MetaFunction = () => [
  { title: "Terminal — Mustafa Ali Eren" },
  { name: "description", content: "Explore the portfolio of Mustafa Ali Eren by typing commands." },
];

export default function TerminalRoute() {
  return <Terminal />;
}
