import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Quality from "@/components/sections/Quality";
import Projects from "@/components/sections/Projects";
import Clients from "@/components/sections/Clients";
import Technologies from "@/components/sections/Technologies";
import Team from "@/components/sections/Team";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Quality />
      <Projects />
      <Clients />
      <Technologies />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
