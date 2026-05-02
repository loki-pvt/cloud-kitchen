function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row">

          {/* Brand */}
          <div className="col-md-4 mb-3">
            <h4>CloudKitchen</h4>
            <p>Delicious food delivered to your doorstep 🍽️</p>
          </div>

          {/* Links */}
          <div className="col-md-4 mb-3">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light text-decoration-none">Home</a></li>
              <li><a href="/menu" className="text-light text-decoration-none">Menu</a></li>
              <li><a href="/cart" className="text-light text-decoration-none">Cart</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-3">
            <h5>Contact</h5>
            <p>Email: support@cloudkitchen.com</p>
            <p>Phone: +91 98765 43210</p>

            {/* Social Icons */}
            <div>
              <i className="bi bi-facebook me-3"></i>
              <i className="bi bi-instagram me-3"></i>
              <i className="bi bi-twitter"></i>
            </div>
          </div>

        </div>

        <hr className="border-light" />

        <p className="text-center mb-0">
          © 2026 CloudKitchen. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;