function SectionHeader({ eyebrow, title, children, level = 2 }) {
  const Heading = level === 1 ? "h1" : "h2";
  return (
    <div className="section-header">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Heading>{title}</Heading>
      {children && <p>{children}</p>}
    </div>
  );
}
export default SectionHeader;
