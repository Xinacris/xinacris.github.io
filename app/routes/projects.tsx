import type { Route } from "./+types/projects";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export async function clientLoader() {
  return {};
}

export const meta: Route.MetaFunction = () => [
  { title: "Projects — Mustafa Ali Eren" },
  { name: "description", content: "Personal projects built by Mustafa Ali Eren." },
];

export default function Projects() {
  return (
    <div className="px-4 py-10 max-w-3xl mx-auto space-y-4">

      {/* Things I Build */}
      <div className="doc-surface rounded-sm p-8">
        <h2 className="section-label">Things I Build</h2>
        <div className="space-y-6">
          {projects.map((p) => (
            <ProjectCard key={p.name} {...p} />
          ))}
        </div>
      </div>
    </div>
  );
}
