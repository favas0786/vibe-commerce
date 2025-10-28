import React from 'react';
import styles from './Cart.module.css';

const Cart = ({ cart, onRemoveFromCart }) => {
  const { items = [], total = 0 } = cart;

  return (
    <div className={styles.cartContainer}>
      <h2>Your Cart</h2>
      {items.length === 0 ? (
        <p className={styles.emptyCart}>Your cart is empty.</p>
      ) : (
        <>
          <ul className={styles.cartItems}>
            {items.map((item) => (
              <li key={item.productId} className={styles.cartItem}>
                <div>
                  <div className={styles.cartItemName}>
                    {item.name} (x{item.qty})
                  </div>
                  <div className={styles.cartItemPrice}>
                    ${(item.price * item.qty).toFixed(2)}
                  </div>
                </div>
                <button 
                  className={styles.removeBtn}
                  onClick={() => onRemoveFromCart(item.productId)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <h3 className={styles.cartTotal}>Total: ${total}</h3>
        </>
      )}
    </div>
  );
};

export default Cart;