import { useEffect, useRef, useState } from "react";
import { YEARS } from "./data";

const N = 1000;

/* A fixed, seeded threshold per mark. Because the marks are ranked once and
   reused for every year, a petition denied at a 2.2% rate is also denied at
   24% -- the field nests instead of reshuffling, so what you watch is the
   regime moving, not new random numbers. */
const THRESHOLDS = Array.from({ length: N }, (_, k) =>
  Math.abs(Math.sin((k + 46) * 12.9898) * 43758.5453) % 1
);

export default function DenialField() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [i, setI] = useState(reducedMotion ? YEARS.length - 2 : 0);
  const [playing, setPlaying] = useState(!reducedMotion);
  const ref = useRef(null);

  // Advance once through the years on first view, then stop and hand over.
  useEffect(() => {
    if (!playing) return;
    const stop = YEARS.length - 2;              // FY2022; FY2023 is partial
    if (i >= stop) return;
    const t = setTimeout(() => setI((v) => v + 1), i === 0 ? 1100 : 850);
    return () => clearTimeout(t);
  }, [i, playing]);

  const year = YEARS[i];
  const denied = Math.round(year.initial * N);

  return (
    <div className="field-block" ref={ref}>
      <div className="field-head">
        <div className="field-readout" aria-live="polite" aria-atomic="true">
          <span className="yr">FY{year.fy}</span>
          <span className="rate">{(year.initial * 100).toFixed(1)}%</span>
          <span className="rate-label">of initial petitions denied</span>
        </div>
        <p className="fine" style={{ margin: 0 }}>
          {denied.toLocaleString()} of 1,000 marks struck
          {year.partial ? " · partial year" : ""}
        </p>
      </div>

      <div className="field-grid" role="img"
           aria-label={`A grid of 1,000 marks. In fiscal year ${year.fy}, ${denied} are struck, representing a ${(year.initial * 100).toFixed(1)} percent initial denial rate.`}>
        {THRESHOLDS.map((t, k) => (
          <span key={k} className={t < year.initial ? "denied" : undefined} />
        ))}
      </div>

      <div className="field-scrub">
        {YEARS.map((y, k) => (
          <button key={y.fy} type="button" aria-pressed={k === i}
                  onClick={() => { setPlaying(false); setI(k); }}>
            {y.fy}
          </button>
        ))}
      </div>

      <p className="fine field-caption">
        Each mark represents one initial H-1B petition in a normalized set of 1,000.
        Struck marks show each year's aggregate denial rate; this keeps the visual scale
        fixed, not the actual petitions or employers. Pick a year.
      </p>
    </div>
  );
}
