import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import Navbar from './components/Navbar';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';

const API_URL = 'http://localhost:5001/api';

function App() {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [receipt, setReceipt] = useState(null);

  const fetchCart = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/cart`);
      setCart(data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const handleAddToCart = async (productId) => {
    try {
      await axios.post(`${API_URL}/cart`, { productId, qty: 1 });
      fetchCart();
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  const handleRemoveFromCart = async (productId) => {
    try {
      await axios.delete(`${API_URL}/cart/${productId}`);
      fetchCart();
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
  };

  const handleCheckout = async (customerDetails) => {
    try {
      const { data } = await axios.post(`${API_URL}/checkout`, { 
        cartItems: cart.items,
        customer: customerDetails 
      });
      setReceipt(data);
      fetchCart();
    } catch (error) {
      console.error('Error during checkout:', error);
    }
  };

  const handleCloseModal = () => {
    setReceipt(null);
  };
  
  const cartItemCount = cart.items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <BrowserRouter>
      <div className="container">
        <Navbar cartItemCount={cartItemCount} />
        
        <main>
          <Routes>
            <Route 
              path="/" 
              element={<ProductPage onAddToCart={handleAddToCart} />} 
            />
            <Route 
              path="/cart" 
              element={<CartPage cart={cart} onRemoveFromCart={handleRemoveFromCart} />} 
            />
            <Route 
              path="/checkout" 
              element={
                <CheckoutPage 
                  cart={cart}
                  onCheckout={handleCheckout}
                  receipt={receipt}
                  onCloseModal={handleCloseModal}
                />
              } 
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;