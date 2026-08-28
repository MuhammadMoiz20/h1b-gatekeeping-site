export default function Figure({ n, src, title, children }) {
  const alt = typeof children === "string" ? `${title}. ${children}` : title;
  return (
    <figure className="figure">
      <img src={`/figures/${src}`} alt={alt} loading="lazy" />
      <figcaption><b>Fig. {n}</b> — {children}</figcaption>
    </figure>
  );
}
