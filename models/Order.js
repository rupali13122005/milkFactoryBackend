const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userEmail: { type: String, required: true },
  userName: { type: String, required: true },
  phone: { type: String, default: '' },
  address: { type: String, required: true },
  items: [
    {
      productId: String,
      name: String,
      price: Number,
      quantity: Number,
      unit: String
    }
  ],
  totalAmount: { type: Number, required: true },
  paymentMode: { type: String, enum: ['UPI', 'Cash on Delivery', 'Card'], default: 'UPI' },
  paymentStatus: { type: String, enum: ['Paid', 'Pending'], default: 'Paid' },
  orderStatus: { type: String, enum: ['Pending', 'Delivered', 'Cancelled'], default: 'Pending' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);
