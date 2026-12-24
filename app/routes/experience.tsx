import type { Route } from "./+types/experience";
import { references, workExperience } from "../data/experience";

export async function clientLoader() {
  return {};
}

export const meta: Route.MetaFunction = () => [
  { title: "Experience — Mustafa Ali Eren" },
  { name: "description", content: "Work history and personal projects of Mustafa Ali Eren." },
];

export default function Experience() {
  return (
    <div className="px-4 py-10 max-w-3xl mx-auto space-y-4">

      {/* Working Experience */}
      <div className="doc-surface rounded-sm p-8">
        <h2 className="section-label">Working Experience</h2>
        <div className="space-y-8">
          {workExperience.map((job, i) => (
            <div key={i}>
              <div className="flex flex-wrap justify-between items-baseline gap-2 mb-2">
                <div>
                  <span className="text-sm font-bold text-[#e8e5de]">{job.company}</span>
                  <span className="text-sm text-[#888]"> &nbsp;{job.role}</span>
                </div>
                <span className="text-xs text-[#888] whitespace-nowrap">{job.period}</span>
              </div>
              <ul className="space-y-1">
                {job.bullets.map((b, j) => (
                  <li key={j} className="bullet-item">
                    <span className="text-sm text-[#e8e5de]">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* References */}
      <div className="doc-surface rounded-sm p-8">
        <h2 className="section-label">References</h2>
        <ul className="space-y-1">
          {references.map((r, i) => (
            <li key={i} className="bullet-item">
              <span className="text-sm text-[#e8e5de]">
                <span className="font-semibold">{r.name}</span>
                {" — "}
                <span className="text-[#888]">{r.title}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
