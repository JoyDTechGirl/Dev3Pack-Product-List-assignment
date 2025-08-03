import { useState } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./App.css";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const handleAddToCart = (product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const handleRemoveFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.id !== productId));
  };

  const handleCartClick = () => {
    setShowCart(!showCart);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <div className="app">
      <Header cartCount={getTotalItems()} onCartClick={handleCartClick} />
      
      <main className="main-content">
        <div className="products-section">
          <h1>Desserts</h1>
          <ProductList 
            onAddToCart={handleAddToCart} 
            cartItems={cartItems} 
          />
        </div>
        
        <div className="cart-section">
          <Cart 
            cartItems={cartItems} 
            onRemove={handleRemoveFromCart}
            isVisible={showCart}
          />
        </div>
      </main>
    </div>
  );
}

export default App;