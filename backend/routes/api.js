const express = require('express');
const router = express.Router();

const { getProducts } = require('../controllers/productController');
const { 
  getCartItems, 
  addToCart, 
  removeFromCart, 
  checkout 
} = require('../controllers/cartController');
router.get('/products', getProducts);
router.get('/cart', getCartItems);
router.post('/cart', addToCart);
router.delete('/cart/:id', removeFromCart);
router.post('/checkout', checkout);

module.exports = router;