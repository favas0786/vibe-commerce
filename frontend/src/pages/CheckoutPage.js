import React from 'react';
import Checkout from '../components/Checkout';

const CheckoutPage = (props) => {
  return (
    <div className="page-container">
      <Checkout 
        cart={props.cart}
        onCheckout={props.onCheckout}
        receipt={props.receipt}
        onCloseModal={props.onCloseModal}
      />
    </div>
  );
};

export default CheckoutPage;