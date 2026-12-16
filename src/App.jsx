import AnimatedBackground from "./components/AnimatedBackground";
import CursorGlow from "./components/CursorGlow";
import CustomCursor from "./components/CustomCursor";
import ScrollProgress from "./components/ScrollProgress";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import StatsStrip from "./components/StatsStrip";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Agents from "./components/Agents";
import Projects from "./components/Projects";
import Principles from "./components/Principles";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="grain relative min-h-screen bg-ink">
      <AnimatedBackground />
      <CursorGlow />
      <CustomCursor />
      <ScrollProgress />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <StatsStrip />
        <Experience />
        <Agents />
        <Projects />
        <Skills />
        <Principles />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}

export default App;
