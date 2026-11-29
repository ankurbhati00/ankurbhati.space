import { Container } from "@/components/container";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Intro } from "@/components/sections/intro";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";

export default function HomePage() {
  return (
    <Container className="pb-12">
      <Intro />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
    </Container>
  );
}
