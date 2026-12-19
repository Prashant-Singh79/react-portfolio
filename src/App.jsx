import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Process from "./components/Process.jsx";
import { Ways, Career, Work, Skills, Footer } from "./components/Sections.jsx";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Process />
        <Ways />
        <Career />
        <Work />
        <Skills />
      </main>
      <Footer />
    </>
  );
}
