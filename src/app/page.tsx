import Hero from "@/components/Hero";
import { About, Capabilities, CaseStudy, Services, Skills, Statement, Testimonials, Toolkit, Work } from "@/components/Sections";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Capabilities />
      <Toolkit />
      <Statement />
      <Work />
      <CaseStudy />
      <Services />
      <Testimonials />
    </main>
  );
}
