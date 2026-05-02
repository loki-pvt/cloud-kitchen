import Header from "../Components/Header";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import Footer from "../Components/Footer";
import BackToCart from "../Components/BackToCart";

function Checkout() {
  const { cart } = useContext(CartContext);

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const handlePayment = () => {
  const options = {
    key: "rzp_test_SkAiNj1azl1X96", // 🔑 from Razorpay dashboard
    amount: total * 100, // amount in paise
    currency: "INR",
    name: "CloudKitchen",
    description: "Order Payment",
    image: "/images/logo.png",  

    handler: function (response) {
      alert("Payment Successful 🎉");
      console.log(response);
    },

    prefill: {
      name: "Customer Name",
      email: "test@example.com",
      contact: "9999999999",
    },

    theme: {
      color: "#dc3545",
    },
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
};
    const [formData, setFormData] = useState({
  firstName: "",
  lastName: "",
  street: "",
  apartment: "",
  city: "",
  state: "",
  country: "",
  zip: "",
  phone: "",
  email: "",
});

const [errors, setErrors] = useState({});
const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};
const validate = () => {
  let newErrors = {};

  if (!formData.firstName.trim()) newErrors.firstName = "First name required";
  if (!formData.lastName.trim()) newErrors.lastName = "Last name required";
  if (!formData.street.trim()) newErrors.street = "Street required";
  if (!formData.apartment.trim()) newErrors.apartment = "Apartment/House.no required";
  if (!formData.city.trim()) newErrors.city = "City required";
  if (!formData.state.trim()) newErrors.state = "State required";
  if (!formData.country.trim()) newErrors.country = "Country required";

  if (!formData.zip.match(/^\d{5,6}$/))
    newErrors.zip = "Enter valid zip code";

  if (!formData.phone.match(/^\d{10}$/))
    newErrors.phone = "Enter valid 10-digit phone";

  if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
    newErrors.email = "Enter valid email";

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

  return (
    <>
      <Header />
      <BackToCart />

      <div className="container-fluid mt-4 px-5">
        <div className="row">

          {/* 🔥 LEFT SIDE: CUSTOMER DETAILS */}
         <div className="col-md-7">
            <h4 className="mb-3">Customer Details</h4>

            <form className="row g-3">

                {/* First Name */}
                <div className="col-md-6">
                <input
                    className="form-control"
                    placeholder="First Name"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                />
                {errors.firstName && <small className="text-danger">{errors.firstName}</small>}
                </div>

                {/* Last Name */}
                <div className="col-md-6">
                <input
                    className="form-control"
                    placeholder="Last Name"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                />
                {errors.lastName && <small className="text-danger">{errors.lastName}</small>}
                </div>

                {/* Street */}
                <div className="col-12">
                <input
                    className="form-control"
                    placeholder="Street"
                    name="street"
                    value={formData.street}
                    onChange={handleChange}
                />
                {errors.street && <small className="text-danger">{errors.street}</small>}
                </div>

                {/* Apartment */}
                <div className="col-md-6">
                <input
                    className="form-control"
                    placeholder="Apartment / House No"
                    name="apartment"
                    value={formData.apartment}
                    onChange={handleChange}
                />
                {errors.apartment && <small className="text-danger">{errors.apartment}</small>}
                </div>

                {/* City */}
                <div className="col-md-6">
                <input
                    className="form-control"
                    placeholder="City"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                />
                {errors.city && <small className="text-danger">{errors.city}</small>}
                </div>

                {/* State */}
                <div className="col-md-6">
                <input
                    className="form-control"
                    placeholder="State"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                />
                {errors.state && <small className="text-danger">{errors.state}</small>}
                </div>

                {/* Country */}
                <div className="col-md-6">
                <input
                    className="form-control"
                    placeholder="Country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                />
                {errors.country && <small className="text-danger">{errors.country}</small>}
                </div>

                {/* Zip */}
                <div className="col-md-6">
                <input
                    className="form-control"
                    placeholder="Zip Code"
                    name="zip"
                    value={formData.zip}
                    onChange={handleChange}
                />
                {errors.zip && <small className="text-danger">{errors.zip}</small>}
                </div>

                {/* Phone */}
                <div className="col-md-6">
                <input
                    className="form-control"
                    placeholder="Phone Number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                />
                {errors.phone && <small className="text-danger">{errors.phone}</small>}
                </div>

                {/* Email */}
                <div className="col-12">
                <input
                    className="form-control"
                    placeholder="Email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                />
                {errors.email && <small className="text-danger">{errors.email}</small>}
                </div>

            </form>
        </div>

          {/* 🔥 RIGHT SIDE: ORDER SUMMARY */}
          <div className="col-md-5">
            <h4 className="mb-3">Order Summary</h4>

            <div className="border rounded p-3">

              {/* Items */}
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="d-flex justify-content-between align-items-center mb-3"
                >
                  <div className="d-flex align-items-center gap-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: "50px", height: "50px", objectFit: "cover" }}
                    />
                    <div>
                      <small>{item.name}</small><br />
                      <small>x {item.quantity}</small>
                    </div>
                  </div>

                  <small>₹{item.price * item.quantity}</small>
                </div>
              ))}

              <hr />

              {/* Total */}
              <div className="d-flex justify-content-between">
                <strong>Total</strong>
                <strong>₹{total}</strong>
              </div>

              <div className="mt-4 p-3 border rounded bg-light">
                <h6 className="mb-2">Payment Methods Available</h6>

                <p className="mb-1">
                    💳 Credit Card / Debit Card
                </p>

                <p className="mb-1">
                    🏦 Net Banking
                </p>

                <small className="text-muted">
                    You will be able to choose your preferred payment method on the next step.
                </small>
              </div>

              {/* Place Order */}
              <button className="btn btn-danger w-100 mt-4"
                        onClick={() => {
                            if (validate()) {
                                handlePayment();
                            } else {
                                alert("Please fill all details correctly ⚠️");
                            }
                        }}>
                Place Order
              </button>

            </div>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Checkout;