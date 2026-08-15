import { useEffect, useState } from "react";
import { HashRouter, useLocation, useNavigate } from "react-router-dom";
import { ScrollTrigger } from "./lib/gsap";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Intro from "./components/sections/Intro";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Work from "./components/sections/Work";
import Services from "./components/sections/Services";
import Marquee from "./components/sections/Marquee";
import Process from "./components/sections/Process";
import BigType from "./components/sections/BigType";
import Contact from "./components/sections/Contact";
import Footer from "./components/Footer";
import ProjectOverlay from "./components/ProjectOverlay";
import Admin from "./pages/Admin";

function Site() {
  const location = useLocation();
  const navigate = useNavigate();
  const [booted, setBooted] = useState(false);

  const isAdmin = location.pathname.startsWith("/admin");
  const projectSlug = location.pathname.startsWith("/project/")
    ? decodeURIComponent(location.pathname.split("/")[2] ?? "")
    : null;

  // Reset scroll when entering/leaving admin
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [isAdmin]);

  if (isAdmin) return <Admin />;

  return (
    <>
      {/* Film grain */}
      <div className="grain" aria-hidden="true" />
      <CustomCursor />

      {!booted && <Preloader onComplete={() => setBooted(true)} />}

      <Navbar start={booted} />

      <main>
        <Hero start={booted} />
        <Intro />
        <About />
        <Skills />
        <Work onOpen={(slug) => navigate(`/project/${slug}`)} />
        <Services />
        <Marquee />
        <Process />
        <BigType />
        <Contact />
      </main>

      <Footer />

      {projectSlug && (
        <ProjectOverlay
          slug={projectSlug}
          onClose={() => navigate(-1)}
          onNext={(slug) => navigate(`/project/${slug}`, { replace: true })}
        />
      )}
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Site />
    </HashRouter>
  );
}
