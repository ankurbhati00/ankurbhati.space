import { Reveal } from "@/components/motion/reveal";
import { SocialLinks } from "@/components/social-links";
import { portfolio } from "@/data/portfolio";
import { encodeEmail } from "@/lib/email";

/** Class label and confidence shown on the detection box, as a video-analytics model would draw it. */
const DETECTION_LABEL = "frontend_dev 0.98";

export function Intro() {
  const { profile, socialLinks } = portfolio;

  return (
    <section id="top" aria-label="Introduction" className="pt-16 pb-8 sm:pt-24 sm:pb-12">
      <Reveal trigger="mount">
        <h1 className="relative inline-block text-[2.25rem] leading-[1.1] font-semibold tracking-tight sm:text-5xl">
          {profile.name}
          <span
            aria-hidden="true"
            className="detect-box pointer-events-none absolute -inset-x-3 -inset-y-2 border-[1.5px] border-accent"
          >
            <span className="absolute bottom-full -left-[1.5px] bg-accent px-1.5 py-1 font-mono text-[10px] leading-none whitespace-nowrap text-accent-foreground">
              {DETECTION_LABEL}
            </span>
          </span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          {profile.role} based in {profile.location}
        </p>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground/85 sm:text-[1.0625rem]">
          {profile.intro}
        </p>
        <SocialLinks
          links={socialLinks}
          email={encodeEmail(profile.email)}
          className="mt-5 -ml-2.5"
        />
      </Reveal>
    </section>
  );
}
