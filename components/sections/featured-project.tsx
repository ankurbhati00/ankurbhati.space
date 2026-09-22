import { ArrowUpRight, BookOpen, Check, LayoutDashboard, ShoppingCart } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { Container } from "@/components/container";
import { GitHubIcon } from "@/components/icons/brand-icons";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { AdminPreview } from "@/components/sections/admin-preview";
import { ShalgamPreview, type PreviewView } from "@/components/sections/shalgam-preview";
import { StorefrontPreview } from "@/components/sections/storefront-preview";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { portfolio } from "@/data/portfolio";
import type { ProjectLinkKind } from "@/data/types";
import { getHost } from "@/lib/site";

const linkIcons: Record<ProjectLinkKind, ComponentType<SVGProps<SVGSVGElement>>> = {
  storefront: ShoppingCart,
  admin: LayoutDashboard,
  storybook: BookOpen,
  github: GitHubIcon,
};

export function FeaturedProject() {
  const [project] = portfolio.personalProjects;
  if (!project) return null;

  const storefront = project.links.find((link) => link.kind === "storefront");
  const admin = project.links.find((link) => link.kind === "admin");

  const views: PreviewView[] = [];
  if (storefront) {
    views.push({ id: "storefront", label: "Storefront", url: storefront.href, panel: <StorefrontPreview /> });
  }
  if (admin) {
    views.push({ id: "admin", label: "Admin", url: admin.href, panel: <AdminPreview /> });
  }

  return (
    <Section id="projects">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              id="projects"
              index="03"
              eyebrow="Personal project"
              title={project.name}
              description={project.tagline}
            />
            {storefront ? (
              <a
                href={storefront.href}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                Open storefront
                <ArrowUpRight aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </Reveal>

        {views.length > 0 ? (
          <Reveal delay={0.05} className="mt-10 sm:mt-12">
            <ShalgamPreview views={views} />
          </Reveal>
        ) : null}

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="min-w-0 lg:col-span-7">
            <p className="text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
              {project.description}
            </p>
            <ul className="mt-6 space-y-3">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
                  <span className="text-[0.9375rem] leading-relaxed text-foreground/85">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.05} className="min-w-0 lg:col-span-5">
            <div className="rounded-xl border border-border bg-card p-6">
              <p className="font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
                Stack
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <li key={technology}>
                    <Badge>{technology}</Badge>
                  </li>
                ))}
              </ul>

              <p className="mt-7 font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
                Links
              </p>
              <ul className="mt-2 divide-y divide-border">
                {project.links.map((link) => {
                  const Icon = linkIcons[link.kind];
                  return (
                    <li key={link.kind}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-4 py-3 text-sm"
                      >
                        <span className="flex shrink-0 items-center gap-2.5 font-medium whitespace-nowrap">
                          <Icon aria-hidden="true" className="size-4 text-muted-foreground" />
                          {link.label}
                        </span>
                        <span className="flex min-w-0 items-center gap-1 font-mono text-xs text-muted-foreground transition-colors group-hover:text-foreground">
                          <span className="truncate">{getHost(link.href)}</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
