import { useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "../projects";

const categories = ["All", ...new Set(projects.map((p) => p.category))];

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const featured = projects.find((p) => p.featured);
  const board = projects.filter(
    (p) => !p.featured && (filter === "All" || p.category === filter)
  );

  return (
    <section id="projects" className="section">
      <div className="page">
        <h2 className="h2 reveal">Things I've built</h2>

        {featured && (
          <article className="mt-16 grid items-end lg:grid-cols-12">
            <a
              href={featured.live}
              target="_blank"
              rel="noreferrer"
              tabIndex={-1}
              aria-hidden="true"
              className="print lift tape block [--tilt:-1.5deg] lg:col-[1/10] lg:row-start-1"
            >
              <img
                src={featured.image}
                alt=""
                width={1600}
                height={1000}
                className="aspect-[16/10] w-full rounded-[3px] object-cover"
              />
            </a>
            <div className="print lift mx-3 -mt-10 p-6 [--tilt:1deg] sm:mx-8 sm:p-8 lg:col-[8/13] lg:row-start-1 lg:mx-0 lg:-mb-14 lg:mt-0">
              <h3 className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">
                {featured.title}
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {featured.description}
              </p>
              <p className="mt-5 font-mono text-[13px] text-muted-foreground">
                {featured.tech.join(" / ")}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button
                  asChild
                  className="h-11 px-5 font-semibold transition-[translate,background-color] hover:-translate-y-0.5 active:translate-y-px"
                >
                  <a href={featured.live} target="_blank" rel="noreferrer">
                    Open live site <ArrowUpRight />
                  </a>
                </Button>
                <a
                  href={featured.code}
                  target="_blank"
                  rel="noreferrer"
                  className="link inline-flex items-center gap-1.5 font-medium"
                >
                  <Github className="size-4" /> Source code
                </a>
              </div>
            </div>
          </article>
        )}

        <div className="mt-28 flex flex-wrap items-center justify-between gap-4 border-t pt-8">
          <h3 className="text-xl font-semibold tracking-tight">More projects</h3>
          <div role="group" aria-label="Filter projects" className="flex gap-1.5">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
                className="cursor-pointer rounded-md px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground aria-pressed:bg-foreground aria-pressed:text-background"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <ul className="board mt-14">
          {board.map((project) => (
            <li key={project.id} className="reveal">
              <article className="print lift group">
                <div className="overflow-hidden rounded-[3px]">
                  <img
                    src={project.image}
                    alt={`Screenshot of ${project.title}`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover transition-[scale] duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="px-2 pt-5 pb-2">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-xl font-semibold tracking-tight">
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="after:absolute after:inset-0"
                      >
                        {project.title}
                      </a>
                    </h3>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      {project.category}
                    </span>
                  </div>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  {project.demo && (
                    <p className="relative mt-3 w-fit font-mono text-xs">
                      Demo login: {project.demo}
                    </p>
                  )}
                  <div className="mt-5 flex items-end justify-between gap-4">
                    <p className="font-mono text-xs text-muted-foreground">
                      {project.tech.join(" / ")}
                    </p>
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noreferrer"
                      className="link relative inline-flex shrink-0 items-center gap-1 text-sm font-medium"
                    >
                      <Github className="size-4" /> Code
                    </a>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Projects;
