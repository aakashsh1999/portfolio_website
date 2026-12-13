import { useCallback, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./views/Home";
import About from "./views/About";
import Projects from "./views/Projects";
import Brands from "./views/Brands";
import Contact from "./views/Contact";
import Experience from "./views/Experience";
import Showcase from "./views/Showcase";
import Stats from "./views/Stats";
import Marquee from "./components/Marquee";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import ScrollProgress from "./components/ScrollProgress";
import { SetupAnimation } from "./helium-animation/react";
import { ThemeProvider } from "./themeProvider";
import { initSpatialScene } from "./spatial";

function App() {
  const [ready, setReady] = useState(false);
  const onPreloaderDone = useCallback(() => setReady(true), []);

  useEffect(() => initSpatialScene(), []);

  return (
    <ThemeProvider>
      <div className={`app-shell ${ready ? "is-ready" : ""}`}>
        {/* Content renders straight away; the preloader is only an overlay */}
        <CustomCursor />
        <ScrollProgress />

        <div className="site-content">
          <SetupAnimation />
          <Navbar />
          <Home />
          <Marquee />
          <Projects />
          <Brands />
          <Showcase />
          <Stats />
          <Experience />
          <About />
          <Contact />
        </div>

        {!ready && <Preloader onDone={onPreloaderDone} />}
      </div>
    </ThemeProvider>
  );
}

export default App;
