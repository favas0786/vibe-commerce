const { getProductById } = require('./productController');
const Cart = require('../models/cartModel'); 

const MOCK_USER_ID = 'mock_user_12345';

const getOrCreateCart = async () => {
  let cart = await Cart.findOne({ userId: MOCK_USER_ID });
  if (!cart) {
    cart = new Cart({ userId: MOCK_USER_ID, items: [] });
    await cart.save();
  }
  return cart;
};

const getCartItems = async (req, res) => {
  try {
    const cart = await getOrCreateCart();
    
    
    const total = cart.items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    
    res.json({ items: cart.items, total: total.toFixed(2) });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching cart', error: error.message });
  }
};

const addToCart = async (req, res) => {
  try {
    const { productId, qty } = req.body;
    const cart = await getOrCreateCart();

    
    const product = await getProductById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    
    const existingItem = cart.items.find(item => item.productId == productId);

    if (existingItem) {
      
      existingItem.qty += qty;
    } else {
      
      cart.items.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        qty: qty,
      });
    }
    
    const updatedCart = await cart.save();
    res.status(201).json(updatedCart);

  } catch (error) {
    res.status(500).json({ message: 'Error adding to cart', error: error.message });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const productId = parseInt(req.params.id, 10);
    const cart = await getOrCreateCart();

    
    const itemIndex = cart.items.findIndex(item => item.productId === productId);

    if (itemIndex > -1) {
      cart.items.splice(itemIndex, 1); 
      await cart.save();
      res.status(200).json({ message: 'Item removed' });
    } else {
      res.status(404).json({ message: 'Item not in cart' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error removing from cart', error: error.message });
  }
};


const checkout = async (req, res) => {
  try {
    const cart = await getOrCreateCart();
    
    if (cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const total = cart.items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    
    const receipt = {
      receiptId: `MOCK-${Date.now()}`,
      total: total.toFixed(2),
      timestamp: new Date().toISOString(),
      itemsPurchased: cart.items.map(item => ({ 
        name: item.name, 
        qty: item.qty, 
        price: item.price 
      })),
    };

    
    cart.items = []; 
    await cart.save();

    res.status(200).json(receipt);
  } catch (error) {
    res.status(500).json({ message: 'Error during checkout', error: error.message });
  }
};

module.exports = {
  getCartItems,
  addToCart,
  removeFromCart,
  checkout,
};