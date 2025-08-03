import React from "react";
import "./Header.css"; 

function Header({ cartCount, onCartClick }) {
  return (
    <div className="header">
      <div className="logo">MyShop</div>
      <div className="cart-icon" onClick={onCartClick}>
        🛒
        <span className="cart-count">{cartCount}</span>
      </div>
    </div>
  );
}

export default Header;
