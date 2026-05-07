import { NavBar } from "@/components/NavBar";
import { Hero } from "@/components/Hero";
import { TechStack } from "@/components/TechStack";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Currently } from "@/components/Currently";
import { DevStats } from "@/components/DevStats";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <DevStats />
        <TechStack />
        <Projects />
        <Experience />
        <Currently />
      </main>
      <Footer />
    </>
  );
}
