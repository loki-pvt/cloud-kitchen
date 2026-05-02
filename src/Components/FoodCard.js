import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function FoodCard({ item }) {
  const { cart, addToCart, setCart } = useContext(CartContext);

  // Check if item exists in cart
  const cartItem = cart.find((c) => c.id === item.id);

  // ➖ decrease
  const decreaseQty = () => {
    const updated = cart
      .map((c) =>
        c.id === item.id
          ? { ...c, quantity: c.quantity - 1 }
          : c
      )
      .filter((c) => c.quantity > 0);

    setCart(updated);
  };

  return (
    <div className="card h-100 shadow-sm position-relative">

      {/* Veg/Non-Veg Badge */}
      <span className={`badge position-absolute top-0 end-0 m-2 ${
        item.type === "veg" ? "bg-success" :
        item.type === "nonveg" ? "bg-danger" : "bg-warning text-dark"
      }`}>
        {item.type === "veg" ? "Veg" : item.type === "nonveg" ? "Non-Veg" : "Egg"}
      </span>

      {/* Image */}
      <img
        src={item.image}
        className="card-img-top"
        alt={item.name}
        style={{ height: "200px", objectFit: "cover" }}
      />

      {/* Content */}
      <div className="card-body d-flex flex-column">
        
        <h5 className="card-title">{item.name}</h5>

        <p className="card-text text-muted small">
          {item.description}
        </p>

        <p className="mb-1">⭐ {item.rating}</p>

        {/* Bottom Section */}
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <h6 className="mb-0">₹{item.price}</h6>

          {/* 🔥 Dynamic Button */}
          {cartItem ? (
            <div className="d-flex align-items-center">
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={decreaseQty}
              >
                -
              </button>

              <span className="px-2">{cartItem.quantity}</span>

              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => addToCart(item)}
              >
                +
              </button>
            </div>
          ) : (
            <button
              className="btn btn-sm btn-danger"
              onClick={() => addToCart(item)}
            >
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default FoodCard;