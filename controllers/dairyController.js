const MilkProduct = require('../models/MilkProduct');
const Order = require('../models/Order');
const Subscription = require('../models/Subscription');
const Feedback = require('../models/Feedback');
const Enquiry = require('../models/Enquiry');

// Products
exports.getProducts = async (req, res) => {
  try {
    res.json(await MilkProduct.find().sort({ createdAt: -1 }));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createProduct = async (req, res) => {
  try {
    res.status(201).json(await MilkProduct.create(req.body));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    await MilkProduct.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Orders & Payments
exports.getOrders = async (req, res) => {
  try {
    const filter = {};
    if (req.query.email) {
      filter.userEmail = req.query.email.trim().toLowerCase();
    }
    res.json(await Order.find(filter).sort({ createdAt: -1 }));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createOrder = async (req, res) => {
  try {
    const payload = {
      ...req.body,
      userEmail: (req.body.userEmail || '').trim().toLowerCase()
    };
    res.status(201).json(await Order.create(payload));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const update = {};
    if (req.body.orderStatus) update.orderStatus = req.body.orderStatus;
    if (req.body.paymentStatus) update.paymentStatus = req.body.paymentStatus;
    const updated = await Order.findByIdAndUpdate(req.params.id, update, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Subscriptions
exports.getSubscriptions = async (req, res) => {
  try {
    const filter = {};
    if (req.query.email) {
      filter.userEmail = req.query.email.trim().toLowerCase();
    }
    res.json(await Subscription.find(filter).sort({ startDate: -1 }));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createSubscription = async (req, res) => {
  try {
    const payload = {
      ...req.body,
      userEmail: (req.body.userEmail || '').trim().toLowerCase()
    };
    res.status(201).json(await Subscription.create(payload));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateSubscriptionStatus = async (req, res) => {
  try {
    const updated = await Subscription.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Feedback
exports.getFeedbacks = async (req, res) => {
  try {
    res.json(await Feedback.find().sort({ createdAt: -1 }));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createFeedback = async (req, res) => {
  try {
    res.status(201).json(await Feedback.create(req.body));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateFeedbackStatus = async (req, res) => {
  try {
    const updated = await Feedback.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status || 'Reviewed' },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Enquiries (Guest / User Contact Us)
exports.getEnquiries = async (req, res) => {
  try {
    res.json(await Enquiry.find().sort({ createdAt: -1 }));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createEnquiry = async (req, res) => {
  try {
    res.status(201).json(await Enquiry.create(req.body));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
