import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Header() {
  const { cart } = useContext(CartContext);

  // 🔢 total quantity (sum of all items)
  const totalItems = cart.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  return (
    <div className="d-flex align-items-center justify-content-between px-4 py-3 shadow-sm sticky-top header-custom">

      {/* Logo */}
      <img
        src="/images/logo.png"
        alt="logo"
        style={{ width: "40px" }}
      />

      {/* Brand Name */}
      <h2 className="mb-0 text-center fw-bold brand-text">
        CloudKitchen
      </h2>

      {/* Cart Icon */}
      <Link to="/cart" className="cart-icon position-relative">
        <i className="bi bi-cart fs-4"></i>

        {/* 🔥 Notification Badge */}
        {totalItems > 0 && (
          <span className="cart-badge">
            {totalItems}
          </span>
        )}
      </Link>
    </div>
  );
}

export default Header;