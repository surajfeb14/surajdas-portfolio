import AnimatedBackground from "./components/AnimatedBackground";
import CursorGlow from "./components/CursorGlow";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="grain relative min-h-screen bg-ink">
      <AnimatedBackground />
      <CursorGlow />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Skills />
        <Projects />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}

export default App;
