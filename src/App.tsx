import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { MusicProvider, useMusic } from "./lib/music";
import { PresenceProvider } from "./lib/presence";
import { Atmosphere, Snowfall } from "./components/fx/Snowfall";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Ticker } from "./components/fx/Ticker";
import { About } from "./components/sections/About";
import { Projects } from "./components/sections/Projects";
import { DiscordSection } from "./components/sections/DiscordSection";
import { Contact } from "./components/sections/Contact";
import { EntryGate } from "./components/EntryGate";
import { MusicPlayer } from "./components/MusicPlayer";

function Shell() {
  const { entered } = useMusic();

  /* Deep links (#projects) need to wait for React to paint the sections. */
  useEffect(() => {
    if (!entered) return;
    const id = window.location.hash.replace("#", "");
    if (!id) return;
    const el = document.getElementById(id);
    if (!el) return;
    const frame = requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: "auto", block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [entered]);

  return (
    <>
      <Atmosphere />
      <Snowfall paused={!entered} />

      <a className="skip-link" href="#about">
        Skip to content
      </a>

      <AnimatePresence>{!entered && <EntryGate />}</AnimatePresence>

      <Navbar />

      <main id="main" className="app">
        <Hero />
        <Ticker />
        <About />
        <Projects />
        <DiscordSection />
        <Contact />
      </main>

      <Footer />
      <MusicPlayer />
    </>
  );
}

export default function App() {
  return (
    <PresenceProvider>
      <MusicProvider>
        <Shell />
      </MusicProvider>
    </PresenceProvider>
  );
}
