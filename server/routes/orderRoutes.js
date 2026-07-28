const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrderById,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  createStripePaymentIntent,
  createRazorpayOrder
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/stripe-intent', protect, createStripePaymentIntent);
router.post('/razorpay-order', protect, createRazorpayOrder);

router.route('/')
  .post(protect, createOrder)
  .get(protect, admin, getAllOrders);

router.get('/my-orders', protect, getMyOrders);

router.route('/:id')
  .get(protect, getOrderById);

router.put('/:id/status', protect, admin, updateOrderStatus);

module.exports = router;
