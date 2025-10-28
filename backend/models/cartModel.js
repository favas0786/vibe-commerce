const mongoose = require('mongoose');

const CartItemSchema = new mongoose.Schema({
  productId: {
    type: Number, 
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  image: {
    type: String,
  },
  qty: {
    type: Number,
    required: true,
    min: 1,
    default: 1,
  },
});

const CartSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      unique: true, 
    },
    items: [CartItemSchema],
  },
  {
    timestamps: true, 
  }
);

module.exports = mongoose.model('Cart', CartSchema);