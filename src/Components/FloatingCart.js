import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function FloatingCart() {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  // Calculate total items
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Calculate total price
  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // ❌ If cart empty → show nothing
  if (cart.length === 0) return null;

  return (
    <div
      className="floating-cart d-flex justify-content-between align-items-center"
      onClick={() => navigate("/cart")}
    >
      <span>{totalItems} items</span>
      <span>₹{totalPrice}</span>
    </div>
  );
}

export default FloatingCart;