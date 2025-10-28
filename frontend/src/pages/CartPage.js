import React from 'react';
import { useNavigate } from 'react-router-dom';
import Cart from '../components/Cart';

const CartPage = ({ cart, onRemoveFromCart }) => {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <Cart cart={cart} onRemoveFromCart={onRemoveFromCart} />
      {cart.items.length > 0 && (
        <div className="checkout-nav-button">
          <button onClick={() => navigate('/checkout')}>
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default CartPage;