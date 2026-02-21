export default function SectionTitle({ title, desc }) {
  return (
    <div className="section-title">
      <h2>{title}</h2>
      <div className="underline"></div>
      {desc ? <p>{desc}</p> : null}
    </div>
  );
}