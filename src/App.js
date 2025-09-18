import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import "./index.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  // Fetch products
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products", err));
  }, []);

  // Add to cart
  const addToCart = (product) => {
    const item = cart.find((c) => c.id === product.id);
    if (item) {
      setCart(
        cart.map((c) =>
          c.id === product.id ? { ...c, qty: c.qty + 1 } : c
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  // Update quantity
  const updateQty = (id, change) => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + change } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  // Place order
  const placeOrder = () => {
    alert("Order placed successfully!");
    setCart([]);
  };

  return (
    <Router>
      <div className="container">
        <header>
          <h1>🛒 Simple Cart App</h1>
          <nav>
            <Link to="/">Products</Link>
            <Link to="/cart">Cart ({cart.length})</Link>
          </nav>
        </header>

        <Routes>
          <Route
            path="/"
            element={<ProductList products={products} addToCart={addToCart} />}
          />
          <Route
            path="/product/:id"
            element={<ProductDetails products={products} addToCart={addToCart} />}
          />
          <Route
            path="/cart"
            element={<Cart cart={cart} updateQty={updateQty} placeOrder={placeOrder} />}
          />
        </Routes>
      </div>
    </Router>
  );
}
