export default function Figure({ n, src, title, children }) {
  return (
    <figure className="figure">
      <img src={`/figures/${src}`} alt={title} loading="lazy" />
      <figcaption><b>Fig. {n}</b> — {children}</figcaption>
    </figure>
  );
}
