import { useEffect, useState } from "react";

const STEPS = [
  ["question", "Question"], ["data", "Data"], ["method", "Method"],
  ["result", "Result"], ["takeaway", "Takeaway"],
];

export default function Rail() {
  const [on, setOn] = useState("question");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setOn(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    STEPS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <nav className="rail" aria-label="Sections">
      {STEPS.map(([id, label]) => (
        <a key={id} href={`#${id}`} className={on === id ? "on" : undefined}
           aria-current={on === id ? "location" : undefined}>{label}</a>
      ))}
    </nav>
  );
}
