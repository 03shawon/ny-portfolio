import About from "@/components/About";
import ContactFooter from "@/components/ContactFooter";
import ExperienceEducation from "@/components/ExperienceEducation";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Image from "next/image";

export default function Home() {
  return (
   <div>
    <Hero></Hero>
    <About></About>
    <Skills></Skills>
    <Projects></Projects>
    <ExperienceEducation></ExperienceEducation>
    <ContactFooter></ContactFooter>
   </div>
  );
}
