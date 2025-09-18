import React from "react";

export default function Cart({ cart, updateQty, placeOrder }) {
  return (
    <div>
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <span>{item.title.slice(0, 20)}...</span>
              <span>${item.price}</span>
              <span>Qty: {item.qty}</span>
              <button className="btn-small" onClick={() => updateQty(item.id, 1)}>+</button>
              <button className="btn-small" onClick={() => updateQty(item.id, -1)}>-</button>
            </div>
          ))}
          <p>
            <b>
              Total: $
              {cart.reduce((acc, item) => acc + item.price * item.qty, 0).toFixed(2)}
            </b>
          </p>
          <button className="btn" onClick={placeOrder}>Place Order</button>
        </div>
      )}
    </div>
  );
}
