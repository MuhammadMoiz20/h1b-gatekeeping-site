import { useEffect, useMemo, useRef, useState } from "react";
import { YEARS } from "./data";

const N = 1000;

/* A fixed, seeded threshold per mark. Because the marks are ranked once and
   reused for every year, a petition denied at a 2.2% rate is also denied at
   24% -- the field nests instead of reshuffling, so what you watch is the
   regime moving, not new random numbers. */
function useThresholds() {
  return useMemo(() => {
    let s = 45;                                   // same seed as the analysis
    const r = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
    return Array.from({ length: N }, r);
  }, []);
}

export default function DenialField() {
  const thresholds = useThresholds();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const ref = useRef(null);

  // Advance once through the years on first view, then stop and hand over.
  useEffect(() => {
    if (!playing) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stop = YEARS.length - 2;              // FY2022; FY2023 is partial
    if (reduced) { setI(stop); setPlaying(false); return; }
    if (i >= stop) { setPlaying(false); return; }
    const t = setTimeout(() => setI((v) => v + 1), i === 0 ? 1100 : 850);
    return () => clearTimeout(t);
  }, [i, playing]);

  const year = YEARS[i];
  const denied = Math.round(year.initial * N);

  return (
    <div className="field-block" ref={ref}>
      <div className="field-head">
        <div className="field-readout">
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
        {thresholds.map((t, k) => (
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
        Each mark is one initial H-1B petition, scaled to 1,000. Struck marks were
        denied. The petitions did not change between these years, and neither did the
        employers filing them. Pick a year.
      </p>
    </div>
  );
}
