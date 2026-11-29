import { CopyEmailButton, EmailLink } from "@/components/email-actions";
import { Section } from "@/components/section";
import { portfolio } from "@/data/portfolio";
import { encodeEmail } from "@/lib/email";

const actionClassName =
  "rounded-sm underline decoration-1 underline-offset-4 transition-colors";

export function Contact() {
  const { profile } = portfolio;
  const encoded = encodeEmail(profile.email);

  return (
    <Section id="contact" title="Contact" delay={0.3}>
      <p className="text-[0.9375rem] leading-relaxed text-foreground/80">{profile.contactNote}</p>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-[0.9375rem]">
        <EmailLink
          encoded={encoded}
          className={`${actionClassName} font-medium text-accent decoration-accent/40 hover:decoration-accent`}
        >
          Send an email
        </EmailLink>
        <CopyEmailButton
          encoded={encoded}
          className={`${actionClassName} cursor-pointer text-muted-foreground decoration-border hover:text-foreground hover:decoration-current`}
        />
      </div>
    </Section>
  );
}
