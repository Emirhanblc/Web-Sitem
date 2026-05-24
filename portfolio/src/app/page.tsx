import { NavBar } from "@/components/NavBar";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { TechStack } from "@/components/TechStack";
import { Experience } from "@/components/Experience";
import { BlogSection } from "@/components/BlogSection";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Projects />
        <TechStack />
        <Experience />
        <BlogSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
