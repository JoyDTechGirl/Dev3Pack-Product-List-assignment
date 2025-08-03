import React, { useState } from "react";
import "./Cart.css";

function Cart({ cartItems, onRemove }) {
  const [showModal, setShowModal] = useState(false);

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const handleConfirmOrder = () => {
    setShowModal(true);
  };

  const handleStartNewOrder = () => {
    setShowModal(false);
    // Clear cart logic would go here
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart">
        <h2>Your Cart ({getTotalItems()})</h2>
        <div className="empty-cart">
          <svg width="128" height="128" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 34a26 26 0 0 1 52 0v4.615L74.285 81H33.715L48 38.615V34Z" fill="#87635A" fillOpacity=".3"/>
          </svg>
          <p>Your added items will appear here</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="cart">
        <h2>Your Cart ({getTotalItems()})</h2>
        
        <div className="cart-items">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <div className="cart-item-details">
                  <span className="quantity">{item.quantity}x</span>
                  <span className="unit-price">@ ${item.price.toFixed(2)}</span>
                  <span className="total-price">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>
              <button 
                className="remove-btn" 
                onClick={() => onRemove(item.id)}
                title={`Remove ${item.name} from cart`}
                aria-label={`Remove ${item.name} from cart`}
              >
                <svg width="10" height="10" xmlns="http://www.w3.org/2000/svg">
                  <path fill="#CAAFA7" d="M8.375 3.375L6.625 1.625l-2.5 2.5-2.5-2.5L-.375 3.375l2.5 2.5-2.5 2.5L1.625 10.375l2.5-2.5 2.5 2.5L8.375 8.375l-2.5-2.5 2.5-2.5Z"/>
                </svg>
                <span className="remove-text">Remove</span>
              </button>
            </div>
          ))}
        </div>

        <div className="cart-total">
          <div className="total-row">
            <span>Order Total</span>
            <span className="total-amount">${getTotalPrice().toFixed(2)}</span>
          </div>
        </div>

        <div className="carbon-neutral">
          <svg width="21" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.5 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" fill="#1EA446"/>
            <path d="M10.5 8.75V2.5M13.25 6l-2.75 2.75L7.75 6" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>This is a <strong>carbon-neutral</strong> delivery</span>
        </div>

        <button className="confirm-order-btn" onClick={handleConfirmOrder}>
          Confirm Order
        </button>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="order-confirmation-modal">
            <div className="modal-header">
              <svg width="48" height="48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 32.121 13.914 25.04l2.828-2.826L21 26.47l10.256-10.257 2.829 2.826L21 32.121Z" fill="#1EA446"/>
              </svg>
              <h2>Order Confirmed</h2>
              <p>We hope you enjoy your food!</p>
            </div>
            
            <div className="order-summary">
              {cartItems.map((item) => (
                <div className="order-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div className="order-item-details">
                    <h4>{item.name}</h4>
                    <div>
                      <span className="quantity">{item.quantity}x</span>
                      <span className="unit-price">@ ${item.price.toFixed(2)}</span>
                    </div>
                  </div>
                  <span className="item-total">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              
              <div className="order-total">
                <span>Order Total: <strong>${getTotalPrice().toFixed(2)}</strong></span>
              </div>
            </div>

            <button className="start-new-order-btn" onClick={handleStartNewOrder}>
              Start New Order
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Cart;