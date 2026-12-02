import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import { About, CaseStudy, Footer, Services, Skills, Statement, Testimonials, Work } from "@/components/Sections";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <About />
      <Statement />
      <Skills />
      <Work />
      <CaseStudy />
      <Services />
      <Testimonials />
      <Footer />
    </main>
  );
}
