import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";

function App() {
  const [cartCount, setCartCount] = useState(0);

  const addToCart = (qty = 1) => {
    setCartCount(cartCount + qty);
  };

  return (
    <BrowserRouter>
      <Navbar cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<Products onAddToCart={addToCart} />} />
        <Route path="/products" element={<Products onAddToCart={addToCart} />} />
        <Route path="/products/:id" element={<ProductDetails onAddToCart={addToCart} />} />
        <Route path="/cart" element={<h2 style={{ textAlign: "center", padding: "50px" }}>Shopping Cart - Cart Count: {cartCount}</h2>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;