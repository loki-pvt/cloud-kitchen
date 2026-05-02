import { useNavigate } from "react-router-dom";

function BackToMenu() {
  const navigate = useNavigate();

  return (
    <div className="container-fluid mt-3 px-5">
      <div className="d-flex justify-content-end">
        <button
          className="btn btn-outline-danger"
          onClick={() => navigate("/menu")}
        >
          ← Back to Menu
        </button>
      </div>
    </div>
  );
}

export default BackToMenu;