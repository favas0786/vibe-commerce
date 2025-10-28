import React, { useState } from 'react';
import styles from './Checkout.module.css';

const Checkout = ({ cart, onCheckout, receipt, onCloseModal }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.items.length === 0) {
      alert('Your cart is empty.');
      return;
    }
    if (!name || !email) {
      alert('Please fill out your name and email.');
      return;
    }
    onCheckout({ name, email });
    setName('');
    setEmail('');
  };

  return (
    <>
      <div className={styles.checkoutContainer}>
        <h2>Checkout</h2>
        <form onSubmit={handleSubmit} className={styles.checkoutForm}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your Email"
            />
          </div>
          <button type="submit" className={styles.checkoutBtn}>
            Place Order
          </button>
        </form>
      </div>
      {receipt && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h2>Checkout Successful!</h2>
            <p><strong>Receipt ID:</strong> {receipt.receiptId}</p>
            <p><strong>Total Paid:</strong> ${receipt.total}</p>
            <p><strong>Date:</strong> {new Date(receipt.timestamp).toLocaleString()}</p>
            <h3>Items Purchased:</h3>
            <ul>
              {receipt.itemsPurchased.map((item, index) => (
                <li key={index}>
                  {item.name} (x{item.qty}) - ${item.price.toFixed(2)} each
                </li>
              ))}
            </ul>
            <button onClick={onCloseModal} className={styles.modalCloseBtn}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Checkout;