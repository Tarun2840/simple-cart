import React from "react";
import { Link } from "react-router-dom";

export default function ProductList({ products, addToCart }) {
  return (
    <div>
      <h2>Products</h2>
      <div className="grid">
        {products.map((p) => (
          <div key={p.id} className="card">
            <img src={p.image} alt={p.title} />
            <h4>{p.title.slice(0, 20)}...</h4>
            <p>${p.price}</p>
            <div className="buttons">
              <Link to={`/product/${p.id}`} className="btn">
                View
              </Link>
              <button className="btn" onClick={() => addToCart(p)}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
