import Header from "../Components/Header";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import BackToMenu from "../Components/BackToMenu";
import Footer from "../Components/Footer";
import { useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();
  const { cart, addToCart, setCart } = useContext(CartContext);

  // ➕ Increase quantity
  const increaseQty = (item) => {
    addToCart(item);
  };

  // ➖ Decrease quantity
  const decreaseQty = (item) => {
    const updated = cart
      .map((c) =>
        c.id === item.id
          ? { ...c, quantity: c.quantity - 1 }
          : c
      )
      .filter((c) => c.quantity > 0);

    setCart(updated);
  };

  // 💰 Total
  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const deliveryFee = total < 500 ? 100 : 0;
  const finalTotal = total + deliveryFee;
  const remaining = 500 - total;

  // 🧾 Empty Cart UI
  if (cart.length === 0) {
    return (
      <>
        <Header />
        <BackToMenu/>
        <div className="container text-center mt-5">
          <h3>Your Cart is Empty 😢</h3>
        </div>
        <Footer/>
      </>
    );
  }

  return (
    <>
      <Header />
      <BackToMenu/>  
      <div className="container-fluid mt-4 px-5">

        {/* Title */}
        <h2 className="mb-4">My Cart 🛒</h2>

        {/* 🛒 Cart Items */}
        {cart.map((item) => (
            <div
                key={item.id}
                className="d-flex align-items-center justify-content-between border rounded p-3 mb-3"
            >

                {/* LEFT: Image + Name */}
                <div className="d-flex align-items-center gap-3">
                <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: "80px", height: "80px", objectFit: "cover" }}
                />
                <div>
                    <h6 className="mb-1">{item.name}</h6>
                </div>
                </div>

                {/* RIGHT: Qty + Total */}
                <div className="d-flex align-items-center gap-4">

                {/* Quantity Controls */}
                <div className="d-flex align-items-center">
                    <button
                    className="btn btn-sm btn-outline-dark"
                    onClick={() => decreaseQty(item)}
                    >
                    -
                    </button>

                    <span className="px-2">{item.quantity}</span>

                    <button
                    className="btn btn-sm btn-outline-dark"
                    onClick={() => increaseQty(item)}
                    >
                    +
                    </button>
                </div>

                {/* ✅ ONLY TOTAL */}
                <h6 className="mb-0">
                    ₹{item.price * item.quantity}
                </h6>

                </div>

            </div>
        ))}
        {total < 500 && (
        <div className="alert alert-warning py-2">
            Add ₹{remaining} more to get <strong>FREE delivery</strong> 🚚
        </div>
        )}
        {/* 💰 Total */}
        {/* 💰 Subtotal */}
        <div className="d-flex justify-content-between mt-4">
        <h5>Subtotal</h5>
        <h5>₹{total}</h5>
        </div>

        {/* 🚚 Delivery Fee */}
        <div className="d-flex justify-content-between mt-2">
        <h6>Delivery Fee</h6>
        <h6>
            {deliveryFee === 0 ? (
            <span className="text-success">FREE</span>
            ) : (
            `₹${deliveryFee}`
            )}
        </h6>
        </div>

        <hr />

        {/* 💳 Final Total */}
        <div className="d-flex justify-content-between">
        <h5>Total</h5>
        <h5>₹{finalTotal}</h5>
        </div>

        {/* ✅ Checkout */}
        <button className="btn btn-danger w-100 mt-4"
                 onClick={() => navigate("/checkout")}>
          Checkout
        </button>

      </div>
      <Footer/>
    </>
  );
}

export default Cart;