import { menu } from "../Data/Menu";
import FoodCard from "../Components/FoodCard";
import Header from "../Components/Header";
import { useContext } from "react";
import { CartContext } from "../context/CartContext"; // ✅ import
import FloatingCart from "../Components/FloatingCart";
import Footer from "../Components/Footer";
import BackToHome from "../Components/BackToHome";

function Menu() {

  // ✅ get addToCart from global context
  const { addToCart } = useContext(CartContext);

  // Group items by category
  const grouped = menu.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  const categories = Object.keys(grouped);

  return (
    <>
      <Header />
      <BackToHome/>

      <div className="container-fluid mt-4 px-5">

        {/* 🔝 Category Navigation */}
        <div className="d-flex overflow-auto gap-3 mb-4 pb-2">
          {categories.map((cat, index) => (
            <a
              key={index}
              href={`#${cat}`}
              className="btn btn-outline-danger"
            >
              {cat}
            </a>
          ))}
        </div>

        {/* 📦 Category Sections */}
        {categories.map((cat) => (
          <div key={cat} id={cat} className="mb-5">

            {/* Category Title */}
            <h4 className="mb-3">{cat}</h4>

            {/* Horizontal Scroll Items */}
            <div className="d-flex overflow-auto gap-3 pb-2">
              {grouped[cat].map((item) => (
                <div style={{ minWidth: "250px" }} key={item.id}>
                  {/* ✅ pass real addToCart */}
                  <FoodCard item={item} addToCart={addToCart} />
                </div>
              ))}
            </div>

          </div>
        ))}

      </div>
      <FloatingCart />
      <Footer/>
    </>
  );
}

export default Menu;