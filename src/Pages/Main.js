import FloatingCart from "../Components/FloatingCart";
import FoodCard from "../Components/FoodCard";
import Footer from "../Components/Footer";
import Hero from "../Components/Hero";
import { menu } from "../Data/Menu";

let Main = () => {

  // ✅ Get one item per category
  const uniqueItems = Object.values(
    menu.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = item; // pick first item of category
      }
      return acc;
    }, {})
  );

  return (
    <>
      <Hero />

      <div className="container mt-5">
        <h2 className="mb-4">Our Best Sellers 🍽️</h2>

        <div className="row">
          {uniqueItems.map((item) => (
            <div className="col-md-4 mb-4" key={item.id}>
              <FoodCard item={item} />
            </div>
          ))}
        </div>
      </div>

      <FloatingCart />
      <Footer />
    </>
  );
};

export default Main;