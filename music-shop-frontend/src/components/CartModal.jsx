import React from 'react';
import { useCart } from '../context/CartContext';

export default function CartModal({ onClose }) {
  const { cart, updateQuantity, removeFromCart, getTotalPrice } = useCart();

  return (
    <div className="cart-modal-overlay" onClick={onClose}>
      <div className="cart-modal" onClick={e => e.stopPropagation()}>
        <div className="cart-header">
          <h3>Il tuo carrello</h3>
          <button onClick={onClose}>✕</button>
        </div>
        <div className="cart-content">
          {cart.length === 0 ? (
            <p>Il carrello è vuoto</p>
          ) : (
            <>
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="item-details">
                    <h4>{item.name}</h4>
                    <p>€{item.price}</p>
                  </div>
                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                    🗑️
                  </button>
                </div>
              ))}
              <div className="cart-total">
                <h4>Totale: €{getTotalPrice().toFixed(2)}</h4>
                <button className="checkout-btn">Procedi al checkout</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
