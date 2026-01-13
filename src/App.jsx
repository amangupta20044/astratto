import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import About from "./sections/About";
import Projects from "./sections/project";
import CTA from "./sections/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="bg-[#F9F9F9]">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Projects />
      <CTA />
      <Footer />
    </main>
  );
}
export default App;