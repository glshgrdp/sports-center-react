export default function AppointmentForm() {
  return (
    <div className="appointment-form-area">
      <h3>Make An Appointment</h3>
      <form id="appointmentForm">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" required />
      </form>
    </div>
  );
}