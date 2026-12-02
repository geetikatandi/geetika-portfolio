import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import { About, Capabilities, CaseStudy, Footer, Services, Skills, Statement, Testimonials, Toolkit, Work } from "@/components/Sections";

export default function Home() {
  return (
    <main>
      <Nav />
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
      <Footer />
    </main>
  );
}
