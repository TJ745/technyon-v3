import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Products from "@/components/sections/Products";
import Testimonials from "@/components/sections/Testimonials";
import Stats from "@/components/sections/Stats";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <div className="section-divider" />
      <About />
      <div className="section-divider" />
      <Products />
      <div className="section-divider" />
      <Testimonials />
      <div className="section-divider" />
      <Stats />
      <div className="section-divider" />
      <Contact />
    </main>
  );
}
