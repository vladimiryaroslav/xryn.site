import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { links, nav } from "../../data/site";
import { useActiveSection, useScrollProgress } from "../../lib/hooks";
import { cls } from "../../lib/utils";
import "../../styles/nav.css";

const ids = nav.map((n) => n.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("is-locked", open);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("is-locked");
    };
  }, [open]);

  return (
    <>
      <header className={cls("nav", scrolled && "nav--scrolled")}>
        <div className="nav__inner wrap">
          <a href="#home" className="nav__brand" aria-label="Xryn — back to top">
            <span className="nav__mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                <path d="M12 3v18M3.6 7.5l16.8 9M20.4 7.5l-16.8 9" />
                <path d="M12 5.6 9.9 3.8M12 5.6l2.1-1.8M12 18.4l-2.1 1.8M12 18.4l2.1 1.8" />
              </svg>
            </span>
            <span className="nav__brand-text">
              xryn<span className="nav__brand-dot">.</span>site
            </span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cls("nav__link", active === item.id && "is-active")}
                aria-current={active === item.id ? "true" : undefined}
              >
                <span className="nav__link-num">{item.num}</span>
                {item.label}
                <span className="nav__link-underline" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <a
              className="nav__cta"
              href={links.discord}
              target="_blank"
              rel="noreferrer noopener"
            >
              Get in touch
              <ArrowUpRight size={14} strokeWidth={2} />
            </a>
            <button
              className="nav__burger"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
        <div className="nav__progress" aria-hidden="true">
          <span style={{ width: `${Math.max(0, Math.min(1, progress)) * 100}%` }} />
        </div>
      </header>

      <div id="mobile-menu" className={cls("mobile", open && "is-open")} aria-hidden={!open}>
        <div className="mobile__glow" aria-hidden="true" />
        <nav className="mobile__nav" aria-label="Mobile">
          {nav.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={cls("mobile__link", active === item.id && "is-active")}
              style={{ transitionDelay: open ? `${90 + i * 55}ms` : "0ms" }}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
            >
              <span className="mobile__num">{item.num}</span>
              <span className="mobile__label">{item.label}</span>
              <ArrowUpRight size={18} className="mobile__arrow" />
            </a>
          ))}
        </nav>
        <div className="mobile__foot">
          <span>Vladimir · Xryn</span>
          <a href={links.github} target="_blank" rel="noreferrer noopener">
            github.com/vladimiryaroslav
          </a>
        </div>
      </div>
    </>
  );
}
