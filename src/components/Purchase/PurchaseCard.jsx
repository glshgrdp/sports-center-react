export default function PurchaseCard({ img, name, oldPrice, newPrice, onAdd }) {
  return (
    <div className="purchase-card">
      <img src={img} alt={name} />
      <h4>{name}</h4>
      <p>
        <span className="old-price">{oldPrice}</span> / {newPrice}
      </p>
      <button className="add-cart" onClick={onAdd}>
        Add To Cart
      </button>
    </div>
  );
}