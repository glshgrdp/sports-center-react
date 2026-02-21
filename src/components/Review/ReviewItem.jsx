export default function ReviewItem({ img, title, role }) {
  return (
    <div className="review-item">
      <div className="client-info">
        <img src={img} alt={title} />
        <div>
          <h4>{title}</h4>
          <p>{role}</p>
        </div>
      </div>
      <div className="comment-bubble">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nulla, sequi quia,
        libero voluptatibus ducimus earum quidem minus eveniet, ex esse rem sed numquam.
      </div>
    </div>
  );
}