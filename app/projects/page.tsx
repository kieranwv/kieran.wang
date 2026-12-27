import type { Metadata } from "next";
import { ProjectCard } from "../components/ProjectCard";
import { isExternalEntry } from "../../lib/markdown";
import { getAllProjects } from "../../lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Kieran Wang 的产品、前端与开源项目。",
};
export const dynamic = "force-static";

export default function ProjectsPage() {
  const projects = getAllProjects();
  const empty = projects.length === 0;

  return (
    <main
      id="top"
      className={`site-column flex-1 px-4 sm:px-8 pt-6 sm:pt-14${
        empty ? " grid place-content-center justify-items-center" : " space-y-8"
      }`}
    >
      <section aria-labelledby="projects-title" className={empty ? "text-center" : "space-y-8"}>
        <h1
          id="projects-title"
          className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-tight"
        >
          Projects
        </h1>
        {empty ? (
          <p className="archive-empty mt-4">Nothing here yet.</p>
        ) : (
          <ul className="spotlight-group space-y-1 m-0 p-0 list-none">
            {projects.map((project) => (
              <li key={project.slug}>
                <ProjectCard
                  item={{
                    slug: project.slug,
                    title: project.title,
                    href:
                      project.href ??
                      `https://github.com/kieranwv/${project.slug}`,
                    external: isExternalEntry(project),
                    description: project.description,
                    icon: project.icon,
                  }}
                />
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
