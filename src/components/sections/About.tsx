import { Cpu, MapPin, ShieldCheck, Terminal, Snowflake, Wrench, ArrowUpRight } from "lucide-react";
import { facts, interests, timeline } from "../../data/site";
import { Reveal } from "../fx/Reveal";
import "../../styles/about.css";

const icons = {
  terminal: Terminal,
  map: MapPin,
  shield: ShieldCheck,
  cpu: Cpu,
} as const;

export function About() {
  return (
    <section id="about" className="section about">
      <div className="wrap">
        <Reveal className="sec-head">
          <div>
            <span className="eyebrow">
              <span className="eyebrow__num">01</span>
              <span className="eyebrow__dash" />
              About
            </span>
            <h2 className="sec-head__title">
              The person behind <em>the terminal</em>
            </h2>
          </div>
          <p className="sec-head__note">
            Self-taught, permanently curious, and usually in the middle of one
            project too many.
          </p>
        </Reveal>

        <div className="about__grid">
          <div className="about__text">
            <Reveal>
              <p className="about__lead">
                I'm a <strong>17-year-old developer from Russia</strong> who started coding in
                2021. What began as curiosity turned into a habit of taking things apart to
                understand how they work — and then rebuilding them a little better.
              </p>
            </Reveal>

            <Reveal delay={80}>
              <p>
                I spend most of my time experimenting with technology: writing tools, building
                websites, and working with old computer hardware. There's a particular satisfaction
                in taking electronic waste that was written off and turning it into a machine that
                still has a job to do — something useful, something with a second life.
              </p>
            </Reveal>

            <Reveal delay={160}>
              <p>
                I also like the messy middle of random projects: exploring new technologies and
                collaborating closely with AI to bring ideas to life faster than I could alone.
                Currently I'm studying <strong>Cyber Security</strong> in college, and steadily
                expanding what I know about programming, systems and networks.
              </p>
            </Reveal>

            <Reveal delay={220} className="about__interests">
              <span className="about__interests-label">
                <Snowflake size={13} strokeWidth={1.6} />
                Usually thinking about
              </span>
              <ul className="about__chips">
                {interests.map((i) => (
                  <li key={i} className="chip">
                    {i}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="about__side">
            <div className="about__facts">
              {facts.map((f, i) => {
                const Icon = icons[f.icon];
                return (
                  <Reveal key={f.label} delay={i * 70} className="fact">
                    <div className="fact__icon">
                      <Icon size={16} strokeWidth={1.6} />
                    </div>
                    <div>
                      <span className="fact__label">{f.label}</span>
                      <span className="fact__value">{f.value}</span>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={260} className="about__now glass">
              <div className="about__now-head">
                <span className="about__now-pulse" aria-hidden="true" />
                <span>Right now</span>
                <span className="about__now-tag">live-ish</span>
              </div>
              <ul>
                <li>
                  <Wrench size={13} strokeWidth={1.7} />
                  Rebuilding this site with React &amp; TypeScript
                </li>
                <li>
                  <ShieldCheck size={13} strokeWidth={1.7} />
                  Studying for cyber security coursework
                </li>
                <li>
                  <Cpu size={13} strokeWidth={1.7} />
                  Looking for another dead laptop to revive
                </li>
              </ul>
              <a href="#projects" className="about__now-link">
                See what I've built
                <ArrowUpRight size={13} />
              </a>
            </Reveal>
          </div>
        </div>

        <Reveal className="tl" delay={60}>
          <div className="tl__head">
            <span className="tl__label">The road so far</span>
            <span className="tl__line" aria-hidden="true" />
            <span className="tl__count">2021 — now</span>
          </div>

          <ol className="tl__list">
            {timeline.map((item, i) => (
              <li key={item.year} className="tl__item" style={{ "--i": i } as React.CSSProperties}>
                <span className="tl__node" aria-hidden="true" />
                <span className="tl__year">{item.year}</span>
                <h3 className="tl__title">{item.title}</h3>
                <p className="tl__text">{item.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
