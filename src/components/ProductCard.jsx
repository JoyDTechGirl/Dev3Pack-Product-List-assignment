import React, { useState, useEffect } from "react";
import "./ProductCard.css";

function ProductCard({ product, onAddToCart, cartItems = [] }) {
  const [isAdded, setIsAdded] = useState(false);
  const [quantity, setQuantity] = useState(0);

  // Check if item is in cart and get its real quantity
  useEffect(() => {
    const cartItem = cartItems.find(item => item.id === product.id);
    if (cartItem) {
      setIsAdded(true);
      setQuantity(cartItem.quantity);
    } else {
      setIsAdded(false);
      setQuantity(0);
    }
  }, [cartItems, product.id]);

  const handleAddToCart = () => {
    onAddToCart(product);
    setIsAdded(true);
  };

  const handleIncrement = () => {
    onAddToCart(product);
  };

  const handleDecrement = () => {
    // This would need a onDecrementCart function from parent
    // For now, we'll just handle the increment
    if (quantity > 1) {
      // You'll need to add decrement functionality in App.jsx
      console.log("Decrement functionality needs to be implemented");
    }
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
        
        {!isAdded ? (
          <button className="add-to-cart-btn" onClick={handleAddToCart}>
            <svg width="21" height="20" xmlns="http://www.w3.org/2000/svg">
              <g fill="#C73B0F" fillRule="nonzero">
                <circle cx="8.5" cy="16.5" r="1.5"/>
                <circle cx="15.5" cy="16.5" r="1.5"/>
                <path d="M5.717 2H0v2h4.717l1.432 8.5h8.302l2.13-8.5H6.717l-.285-2Z"/>
              </g>
            </svg>
            Add to Cart
          </button>
        ) : (
          <div className="quantity-controls">
            <button 
              className="quantity-btn decrement-btn" 
              onClick={handleDecrement}
              title="Decrease quantity"
            >
              <svg width="10" height="2" xmlns="http://www.w3.org/2000/svg">
                <path fill="#fff" d="M0 0h10v2H0z"/>
              </svg>
            </button>
            <span className="quantity" title={`${quantity} in cart`}>
              {quantity}
            </span>
            <button 
              className="quantity-btn increment-btn" 
              onClick={handleIncrement}
              title="Increase quantity"
            >
              <svg width="10" height="10" xmlns="http://www.w3.org/2000/svg">
                <path fill="#fff" d="M4 0v4H0v2h4v4h2V6h4V4H6V0H4z"/>
              </svg>
            </button>
          </div>
        )}
      </div>
      
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
}

export default ProductCard;