import dynamic from "next/dynamic";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Experience from "@/components/sections/experience";
import Projects from "@/components/sections/projects";
import Skills from "@/components/sections/skills";
import {
  Education,
  Languages,
  SoftSkills,
} from "@/components/sections/education-languages";
import Contact from "@/components/sections/contact";

const BackgroundEffects = dynamic(
  () => import("@/components/ui/background-effects"),
  {
    ssr: false,
    loading: () => null,
  }
);

export default function Home() {
  return (
    <>
      <BackgroundEffects />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Languages />
      <SoftSkills />
      <Contact />
    </>
  );
}
