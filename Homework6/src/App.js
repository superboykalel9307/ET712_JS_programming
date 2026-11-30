import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import NotFound from "./pages/NotFound";

function App() {
  // The cart is stored here so every page can use the same cart information.
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    // Do not add a product if its ID is already in the cart.
    setCart((currentCart) => {
      const alreadyAdded = currentCart.some((item) => item.id === product.id);
      if (alreadyAdded) {
        return currentCart;
      }
      return [...currentCart, product];
    });
  }

  function removeFromCart(productId) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== productId)
    );
  }

  return (
    <div className="app">
      <Navbar cartCount={cart.length} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/products"
          element={<Products cart={cart} onAddToCart={addToCart} />}
        />
        <Route
          path="/cart"
          element={<Cart cart={cart} onRemoveFromCart={removeFromCart} />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer className="footer">
        <p>© 2026 Kal-el's Curious Cart | React Router Lab</p>
      </footer>
    </div>
  );
}

export default App;