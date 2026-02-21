import ReviewItem from "./ReviewItem";

const reviews = [
  { img: "/client1.jpg", title: "Diet Expert", role: "CFO" },
  { img: "/client2.jpg", title: "Cardio Trainer", role: "CEO" },
];

export default function ReviewGrid() {
  return (
    <div className="review-grid">
      {reviews.map((r) => (
        <ReviewItem key={r.title} {...r} />
      ))}
    </div>
  );
}