import PurchaseCard from "./PurchaseCard";

export default function PurchaseGrid({ products, onAdd }) {
  return (
    <div className="purchase-grid">
      {products.map((p, i) => (
        <PurchaseCard
          key={i}
          img={p.img}
          name={p.name}
          oldPrice={p.oldPrice}
          newPrice={p.newPrice}
          onAdd={() => onAdd(p)}
        />
      ))}
    </div>
  );
}