export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-title">
          <h2>CONTACT US</h2>
          <div className="underline"></div>
          <p className="contact-top-text">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptates, quasi totam
            similique dignissimos voluptatem fugiat reprehenderit aliquid odio nostrum nihil.
          </p>
        </div>

        <div className="contact-container">
          {/* LEFT */}
          <div className="contact-left">
            <div className="contact-header-info">
              <div className="info-box">
                <strong>Mobile Number</strong>
                <p>+135 773 321 4442</p>
              </div>

              <div className="info-box">
                <strong>Email Address</strong>
                <p>demo@powerfull.com</p>
              </div>
            </div>

            <div className="appointment-form-area">
              <h3>Make An Appointment</h3>

              <form>
                <input type="text" placeholder="Your Name" />
                <input type="email" placeholder="Your Email" />
                <textarea placeholder="Your Message"></textarea>
              </form>
            </div>
          </div>

          {/* RIGHT */}
          <div className="contact-right">
            <div className="map-wrapper">
              <iframe
                title="map"
                src="https://www.google.com/maps?q=Taksim%20Meydan%C4%B1&output=embed"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}