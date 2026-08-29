export default function Figure({ n, src, title, alt, children }) {
  return (
    <figure className="figure">
      <img src={`/figures/${src}`} alt={alt} loading="lazy" />
      <figcaption>
        <b>Fig. {n}</b> — <span className="figure-title">{title}.</span> {children}
      </figcaption>
    </figure>
  );
}
