import Navbar from "@/components/navbar";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from"@/sections/Skills";
import Projects from"@/sections/Projects";
import Contact from "@/sections/contact";
import Certificate from "@/sections/Certificate";


export default function Home() {
  return (
    <main className="bg-[#0B1120] min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Certificate />
      <Contact />
    </main>
  );
}

