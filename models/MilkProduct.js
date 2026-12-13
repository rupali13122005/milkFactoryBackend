const mongoose = require('mongoose');

const milkProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, default: 'Fresh Milk' },
  price: { type: Number, required: true },
  unit: { type: String, default: '1 Liter' },
  fatPercentage: { type: String, default: '4.5%' },
  stock: { type: Number, default: 100 },
  image: { type: String, default: '/images/milk-pack.svg' },
  description: { type: String, default: 'Pure and fresh dairy product from Sakas Milk Factory.' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('MilkProduct', milkProductSchema);
