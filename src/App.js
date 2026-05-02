import './App.css';
import Main from './Pages/Main';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Menu from './Pages/Menu';
import Cart from './Pages/Cart';
import CartProvider from './context/CartContext';
import Checkout from './Pages/Checkout';

function App() {
  return (
    <>
      <CartProvider>
         <BrowserRouter>
          <Routes>
            <Route path="/" element={<Main />} /> 
            <Route path="/menu" element={<Menu />} />
            <Route path="/cart" element={<Cart />} /> 
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
      {/* <Main></Main> */}
    </>
  );
}

export default App;
