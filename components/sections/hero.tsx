import { ArrowRight } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/motion/reveal";
import { HeroVisual } from "@/components/sections/hero-visual";
import { SocialLinks } from "@/components/social-links";
import { buttonVariants } from "@/components/ui/button";
import { portfolio } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Hero() {
  const { profile, socialLinks, experience } = portfolio;
  const [currentRole] = experience;

  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-dot-grid opacity-60 [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]"
      />
      <Container className="grid gap-12 pt-14 pb-20 sm:pt-20 sm:pb-24 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pt-24 lg:pb-32">
        <div className="min-w-0 lg:col-span-7">
          <Reveal trigger="mount">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {profile.status}
            </p>
          </Reveal>
          <Reveal trigger="mount" delay={0.05}>
            <h1 className="mt-6 max-w-xl text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {profile.headline}
            </h1>
          </Reveal>
          <Reveal trigger="mount" delay={0.1}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.intro}
            </p>
          </Reveal>
          <Reveal trigger="mount" delay={0.15}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className={cn(buttonVariants({ size: "lg" }), "group")}>
                View Projects
                <ArrowRight
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>
              <a href="#contact" className={buttonVariants({ variant: "outline", size: "lg" })}>
                Contact Me
              </a>
            </div>
          </Reveal>
          <Reveal trigger="mount" delay={0.2}>
            <div className="mt-8 flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                Find me on
              </span>
              <SocialLinks links={socialLinks} />
            </div>
          </Reveal>
        </div>

        {currentRole ? (
          <Reveal trigger="mount" delay={0.2} className="min-w-0 lg:col-span-5">
            <HeroVisual profile={profile} experience={currentRole} />
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
