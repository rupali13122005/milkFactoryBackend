const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const dairyController = require('../controllers/dairyController');

// Auth & Customers
router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/customers', authController.getCustomers);
router.put('/profile', authController.updateProfile);

// Products
router.get('/products', dairyController.getProducts);
router.post('/products', dairyController.createProduct);
router.delete('/products/:id', dairyController.deleteProduct);

// Orders & Payments
router.get('/orders', dairyController.getOrders);
router.post('/orders', dairyController.createOrder);
router.patch('/orders/:id', dairyController.updateOrderStatus);

// Subscriptions
router.get('/subscriptions', dairyController.getSubscriptions);
router.post('/subscriptions', dairyController.createSubscription);
router.patch('/subscriptions/:id', dairyController.updateSubscriptionStatus);

// Feedback
router.get('/feedbacks', dairyController.getFeedbacks);
router.post('/feedbacks', dairyController.createFeedback);
router.patch('/feedbacks/:id', dairyController.updateFeedbackStatus);

// Contact Enquiries
router.get('/enquiries', dairyController.getEnquiries);
router.post('/enquiries', dairyController.createEnquiry);

module.exports = router;
