export default function TrainerCard({ img, name, title }) {
  return (
    <div className="trainer-card">
      <div className="trainer-img-container">
        <img src={img} alt={name} />
      </div>

      <div className="trainer-info-badge">
        <h4>{name}</h4>
        <p>{title}</p>
      </div>
    </div>
  );
}