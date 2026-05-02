import { useNavigate } from "react-router-dom";

function BackToCart() {
  const navigate = useNavigate();

  return (
    <div className="container-fluid mt-3 px-5">
      <div className="d-flex justify-content-end">
        <button
          className="btn btn-outline-danger"
          onClick={() => navigate("/cart")}
        >
          ← Back to Cart
        </button>
      </div>
    </div>
  );
}

export default BackToCart;