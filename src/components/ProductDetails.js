import React from "react";
import { useParams, Link } from "react-router-dom";

export default function ProductDetails({ products, addToCart }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <p>Loading...</p>;

  return (
    <div className="details">
      <img src={product.image} alt={product.title} />
      <div>
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <p><b>${product.price}</b></p>
        <button className="btn" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
        <Link to="/" className="btn">Back</Link>
      </div>
    </div>
  );
}
