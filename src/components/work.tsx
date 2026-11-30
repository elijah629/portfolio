import { projects } from "@/data/projects";
import { ProjectCard } from "./project-card";

const categories = [
  ["web", "Web and product engineering"],
  ["hardware", "Hardware and embedded systems"],
  ["systems", "Systems and compiler experiments"],
  ["nix", "Developer tooling and Nix"],
  ["ml", "AI and machine learning"],
] as const;

export function Work() {
  return (
    <section id="work" className="min-h-screen w-full px-6 py-16">
      <div className="mx-auto mb-10 max-w-4xl text-center">
        <h2 className="text-4xl font-bold md:text-6xl">Projects.</h2>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        {categories.map(([key, label]) => {
          const entries = projects[key].filter(
            (project) => project.slug !== "the-chair",
          );
          if (!entries.length) return null;

          return (
            <section aria-labelledby={`projects-${key}`} key={key}>
              <h3
                className="mb-4 text-2xl font-bold md:text-3xl"
                id={`projects-${key}`}
              >
                {label}
              </h3>
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {entries.map((project) => (
                  <li className="min-w-0" key={project.slug}>
                    <ProjectCard project={project} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </section>
  );
}
