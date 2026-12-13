const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  userEmail: { type: String, required: true },
  userName: { type: String, required: true },
  productName: { type: String, required: true },
  planType: { type: String, enum: ['Daily Morning', 'Daily Evening', 'Weekly', 'Monthly'], default: 'Daily Morning' },
  litersPerDay: { type: Number, default: 1 },
  monthlyAmount: { type: Number, required: true },
  status: { type: String, enum: ['Active', 'Paused', 'Cancelled'], default: 'Active' },
  startDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Subscription', subscriptionSchema);
