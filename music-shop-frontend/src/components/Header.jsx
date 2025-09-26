import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartModal from './CartModal';

export default function Header() {
  const { getTotalItems } = useCart();
  const [showCart, setShowCart] = useState(false);

  return (
    <header className="header">
      <div className="container">
        <div className="nav">
          <h1><Link to="/">🎵 MusicShop</Link></h1>
          <nav>
            <Link to="/">Home</Link>
            <Link to="/posts">Blog</Link>
            <button className="cart-btn" onClick={() => setShowCart(!showCart)}>
              🛒 Carrello ({getTotalItems()})
            </button>
          </nav>
        </div>
      </div>
      {showCart && <CartModal onClose={() => setShowCart(false)} />}
    </header>
  );
}
