export default function Trainers() {
  const trainers = [
    { img: "/trainer1.jpg", name: "Jane Doe", title: "Yoga Trainer" },
    { img: "/trainer2.jpg", name: "John Smith", title: "Personal Trainer" },
    { img: "/trainer3.jpg", name: "Emily Brown", title: "Cardio Trainer" },
  ];

  return (
    <section id="trainer" className="trainers-section">
      <div className="container">
        <div className="section-title">
          <h2>OUR BEST TRAINERS</h2>
          <div className="underline"></div>
          <p>Meet our professional trainers who will guide you through your fitness journey.</p>
        </div>

        <div className="trainer-grid">
          {trainers.map((t, i) => (
            <div className="trainer-card" key={i}>
              <div className="trainer-img-container">
                <img src={t.img} alt={t.name} />
              </div>

              <div className="trainer-info-badge">
                <h4>{t.name}</h4>
                <p>{t.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}