export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-logo">
            <img src="/logo.png" alt="Powerfull" style={{ height: 40 }} />
            <h2>POWERFULL</h2>
          </div>

          <p className="footer-desc">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nam laudantium natus adipisci
            cupiditate libero id, tenetur doloremque omnis perferendis ipsam molestias eos quod modi,
            voluptatum dignissimos! Non error beatae veritatis deserunt necessitatibus ducimus dolores.
          </p>
        </div>

        <div className="footer-bottom-links">
          <div className="footer-col">
            <h3>Information</h3>
            <ul>
              <li><a href="#home">About Us</a></li>
              <li><a href="#classes">Classes</a></li>
              <li><a href="#purchase">Blog</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Helpful Links</h3>
            <ul>
              <li><a href="#services">Services</a></li>
              <li><a href="#support">Supports</a></li>
              <li><a href="#terms">Terms & Condition</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}