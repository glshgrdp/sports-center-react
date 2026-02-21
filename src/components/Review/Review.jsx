export default function Review() {
  const reviews = [
    {
      img: "/client1.jpg",
      name: "Diet Expert",
      title: "CFO",
      text:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia, eos a velit, nulla saepe, expedita provident quisquam neque fuga laboriosam facere ipsam! Quam quia dolores veniam fuga, soluta ipsum magni.",
    },
    {
      img: "/client2.jpg",
      name: "Cardio Trainer",
      title: "CEO",
      text:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos dolores voluptatem aliquid quidem quaerat asperiores architecto ratione. Magni cum praesentium fuga voluptatem eius sunt quibusdam tenetur! Labore eveniet nobis illum.",
    },
  ];

  return (
    <section id="review" className="review-section">
      <div className="container">
        <div className="section-title">
          <h2>REVIEW CLIENT</h2>
          <div className="underline"></div>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Debitis rem quibusdam autem,
            reprehenderit iusto voluptate neque repudiandae ad praesentium.
          </p>
        </div>

        <div className="review-grid">
          {reviews.map((r, i) => (
            <div className="review-item" key={i}>
              <div className="review-header" style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <img src={r.img} alt={r.name} style={{ width: 54, height: 54, borderRadius: "50%", objectFit: "cover" }} />
                <div>
                  <h4 style={{ margin: 0 }}>{r.name}</h4>
                  <p style={{ margin: 0, opacity: 0.8 }}>{r.title}</p>
                </div>
              </div>

              <div className="comment-bubble">
                <p>{r.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}