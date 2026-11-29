import { Section } from "@/components/section";
import { TextLink } from "@/components/text-link";
import { portfolio } from "@/data/portfolio";

export function Projects() {
  return (
    <Section id="projects" title="Projects" delay={0.12}>
      <div className="space-y-8">
        {portfolio.personalProjects.map((project) => (
          <article key={project.id}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="leading-6 font-medium">{project.name}</h3>
              <ul
                aria-label={`${project.name} links`}
                className="flex flex-wrap gap-x-4 text-sm text-muted-foreground"
              >
                {project.links.map((link) => (
                  <li key={link.kind}>
                    <TextLink href={link.href}>{link.label}</TextLink>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-foreground/80">
              {project.description}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Built with {project.technologies.join(", ")}.
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
