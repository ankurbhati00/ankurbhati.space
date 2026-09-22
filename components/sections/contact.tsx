import { Mail } from "lucide-react";
import { Container } from "@/components/container";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand-icons";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { CopyEmailButton } from "@/components/sections/copy-email-button";
import { buttonVariants } from "@/components/ui/button";
import { portfolio } from "@/data/portfolio";

export function Contact() {
  const { profile, socialLinks } = portfolio;
  const github = socialLinks.find((link) => link.id === "github");
  const linkedin = socialLinks.find((link) => link.id === "linkedin");

  return (
    <Section id="contact">
      <Container className="max-w-3xl">
        <Reveal>
          <SectionHeading
            id="contact"
            index="06"
            eyebrow="Contact"
            align="center"
            title={
              <>
                Have a project in mind?{" "}
                <span className="block text-muted-foreground">
                  {"Let's build something thoughtful."}
                </span>
              </>
            }
            description={profile.contactNote}
          />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${profile.email}`} className={buttonVariants({ size: "lg" })}>
              <Mail aria-hidden="true" />
              Email me
            </a>
            {github ? (
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                <GitHubIcon aria-hidden="true" />
                GitHub
              </a>
            ) : null}
            {linkedin ? (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                <LinkedInIcon aria-hidden="true" />
                LinkedIn
              </a>
            ) : null}
          </div>
          <div className="mt-8 flex justify-center">
            <CopyEmailButton email={profile.email} />
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
