import { ArrowUp, Github, Globe } from "lucide-react";
import { links, nav } from "../../data/site";
import "../../styles/footer.css";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__snow" aria-hidden="true">
          <span className="footer__snow-line" />
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
            <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
            <path d="M12 5.4 10.2 3.8M12 5.4l1.8-1.6M12 18.6l-1.8 1.6M12 18.6l1.8 1.6" />
          </svg>
          <span className="footer__snow-line" />
        </div>

        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__mark">xryn<span>.</span>site</span>
            <p>
              Vladimir — developer &amp; digital creator.
              <br />
              Built in Russia, between projects.
            </p>
          </div>

          <nav className="footer__nav" aria-label="Footer">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                <span>{n.num}</span>
                {n.label}
              </a>
            ))}
          </nav>

          <div className="footer__social">
            <a href={links.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub">
              <Github size={16} strokeWidth={1.7} />
            </a>
            <a href={links.discord} target="_blank" rel="noreferrer noopener" aria-label="Discord">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.317 4.369a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.891.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.176 1.095 2.157 2.418 0 1.334-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.176 1.095 2.157 2.418 0 1.334-.946 2.419-2.157 2.419z" />
              </svg>
            </a>
            <a href={links.site} aria-label="Website">
              <Globe size={16} strokeWidth={1.7} />
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Vladimir · Xryn</span>
          <span className="footer__mid">
            React · TypeScript · Framer Motion · an unreasonable amount of snow
          </span>
          <a href="#home" className="footer__top-link">
            Back to top
            <ArrowUp size={12} strokeWidth={2} />
          </a>
        </div>
      </div>
    </footer>
  );
}
