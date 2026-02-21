export default function Toast({ show, message }) {
  if (!show) return null;
  return <div className="cart-notification">{message}</div>;
}