import React from 'react';
import ProductList from '../components/ProductList';

const ProductPage = ({ onAddToCart }) => {
  return (
    <div className="page-container">
      <ProductList onAddToCart={onAddToCart} />
    </div>
  );
};

export default ProductPage;