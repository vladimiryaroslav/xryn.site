import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { useMusic } from "../lib/music";
import { Snowfall } from "./fx/Snowfall";
import "../styles/gate.css";

export function EntryGate() {
  const { enter } = useMusic();

  useEffect(() => {
    document.body.classList.add("is-locked");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") enter(true);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("is-locked");
    };
  }, [enter]);

  return (
    <motion.div
      className="gate"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(14px)" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="gate__aurora" aria-hidden="true" />
      <Snowfall />

      <motion.div
        className="gate__card"
        initial={{ opacity: 0, y: 26, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      >
        <span className="gate__corner gate__corner--tl" aria-hidden="true" />
        <span className="gate__corner gate__corner--tr" aria-hidden="true" />
        <span className="gate__corner gate__corner--bl" aria-hidden="true" />
        <span className="gate__corner gate__corner--br" aria-hidden="true" />

        <motion.div
          className="gate__mark"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          aria-hidden="true"
        >
          <span className="gate__ring gate__ring--1" />
          <span className="gate__ring gate__ring--2" />
          <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
            <path d="M32 8v48M10 20l44 24M54 20L10 44" />
            <path d="M32 14.5 26.5 9M32 14.5 37.5 9M32 49.5 26.5 55M32 49.5 37.5 55" />
            <path d="M10 20l-1.5-7M10 20l-7 1.5M54 44l1.5 7M54 44l7-1.5" />
            <path d="M54 20l7-1.5M54 20l1.5-7M10 44l-7 1.5M10 44l-1.5 7" />
          </svg>
        </motion.div>

        <p className="gate__eyebrow">Vladimir · Xryn</p>
        <h1 className="gate__title">
          xryn<span>.</span>site
        </h1>
        <p className="gate__sub">
          Developer, tinkerer, collector of dying hardware.
          <br />
          A small corner of the internet — with snow on it.
        </p>

        <div className="gate__actions">
          <button className="btn btn--primary gate__btn" onClick={() => enter(true)}>
            <Volume2 size={16} strokeWidth={2} />
            Enter with music
          </button>
          <button className="btn btn--ghost gate__btn" onClick={() => enter(false)}>
            <VolumeX size={16} strokeWidth={2} />
            Enter silently
          </button>
        </div>

        <p className="gate__fine">
          Music is a small Christmas playlist. You can mute it or skip tracks from the player in the
          bottom-right corner.
        </p>

        <a className="gate__skip" href="#about" onClick={() => enter(false)}>
          Just take me to the site
          <ArrowRight size={13} />
        </a>
      </motion.div>

      <div className="gate__foot">
        <span>EST. 2021</span>
        <span className="gate__foot-dot" />
        <span>Russia</span>
        <span className="gate__foot-dot" />
        <span>Cyber Security</span>
      </div>
    </motion.div>
  );
}
