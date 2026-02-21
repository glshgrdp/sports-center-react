export default function Purchase() {
  const products = [
    { img: "/purchase1.jpg", name: "Kettlebell / 5kg", oldPrice: "89,99$", newPrice: "59,99$" },
    { img: "/purchase2.jpg", name: "Treadmill", oldPrice: "899,99$", newPrice: "599,99$" },
    { img: "/purchase3.jpg", name: "Adjustable Dumbbell", oldPrice: "199,99$", newPrice: "149,99$" },
    { img: "/purchase4.jpg", name: "Yoga Mat", oldPrice: "29,99$", newPrice: "19,99$" },
  ];

  return (
    <section id="purchase" className="purchase-section">
      <div className="container">
        <div className="section-title">
          <h2>PURCHASE FROM US</h2>
          <div className="underline"></div>
          <p>Choose the best fitness products and start your journey with powerful equipment.</p>
        </div>

        <div className="purchase-grid">
          {products.map((p, i) => (
            <div className="purchase-card" key={i}>
              <img src={p.img} alt={p.name} />
              <h4>{p.name}</h4>

              <p>
                <span className="old-price">{p.oldPrice}</span>
                <span>/</span>
                <span>{p.newPrice}</span>
              </p>

              <button className="add-cart">Add To Cart</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}