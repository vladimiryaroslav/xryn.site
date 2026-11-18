import "../../styles/ticker.css";

const words = [
  "Developer",
  "Python",
  "Web",
  "Old hardware",
  "E-waste revival",
  "Cyber security",
  "AI-assisted",
  "Experiments",
];

export function Ticker() {
  const strip = (
    <span className="ticker__strip">
      {words.map((w) => (
        <span key={w} className="ticker__item">
          {w}
          <span className="ticker__star" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </span>
  );

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {strip}
        {strip}
      </div>
      <span className="ticker__fade ticker__fade--l" />
      <span className="ticker__fade ticker__fade--r" />
    </div>
  );
}
