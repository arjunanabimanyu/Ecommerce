const Order = require('../models/Order');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const createOrder = asyncHandler(async (req, res) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    taxPrice,
    shippingPrice,
    discountAmount,
    totalPrice,
    paymentResult
  } = req.body;

  if (!orderItems || orderItems.length === 0) {
    res.status(400);
    throw new Error('No order items provided');
  }

  const isPaid = paymentMethod !== 'COD';

  const order = new Order({
    user: req.user._id,
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    taxPrice,
    shippingPrice,
    discountAmount: discountAmount || 0,
    totalPrice,
    isPaid,
    paidAt: isPaid ? Date.now() : null,
    paymentResult: paymentResult || { id: 'COD-' + Date.now(), status: isPaid ? 'COMPLETED' : 'PENDING' },
    orderStatus: 'Pending',
    trackingHistory: [
      {
        status: 'Order Placed',
        description: 'Your order has been placed successfully and is awaiting processing.'
      }
    ]
  });

  const createdOrder = await order.save();

  // Decrement stock for ordered products
  for (const item of orderItems) {
    await Product.findByIdAndUpdate(item.product, {
      $inc: { stock: -item.quantity }
    });
  }

  // Clear user cart
  await Cart.findOneAndUpdate({ user: req.user._id }, { items: [], couponCode: '', discountPercentage: 0 });

  res.status(201).json({
    success: true,
    data: createdOrder
  });
});

// @desc    Get order details by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  // Ensure user owns order or is admin
  if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to view this order');
  }

  res.json({ success: true, data: order });
});

// @desc    Get logged in user orders
// @route   GET /api/orders/my-orders
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, data: orders });
});

// @desc    Get all orders (Admin)
// @route   GET /api/orders
// @access  Private/Admin
const getAllOrders = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const totalOrders = await Order.countDocuments({});
  const orders = await Order.find({})
    .populate('user', 'name email')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.json({
    success: true,
    count: orders.length,
    totalOrders,
    totalPages: Math.ceil(totalOrders / limit),
    currentPage: page,
    data: orders
  });
});

// @desc    Update order status (Admin)
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status, trackingNumber, trackingDescription } = req.body;
  const order = await Order.findById(req.params.id);

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  order.orderStatus = status || order.orderStatus;
  if (trackingNumber) order.trackingNumber = trackingNumber;

  if (status === 'Delivered') {
    order.isPaid = true;
    order.paidAt = Date.now();
    order.deliveredAt = Date.now();
  }

  order.trackingHistory.push({
    status: status,
    description: trackingDescription || `Order status updated to ${status}`
  });

  await order.save();
  res.json({ success: true, data: order });
});

// @desc    Create Stripe Payment Intent (Mockable fallback)
// @route   POST /api/orders/stripe-intent
// @access  Private
const createStripePaymentIntent = asyncHandler(async (req, res) => {
  const { amount } = req.body;
  
  if (process.env.STRIPE_SECRET_KEY) {
    try {
      const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100),
        currency: 'usd',
        payment_method_types: ['card']
      });
      return res.json({ success: true, clientSecret: paymentIntent.client_secret });
    } catch (err) {
      console.error('Stripe error:', err.message);
    }
  }

  // Fallback mock payment intent
  res.json({
    success: true,
    clientSecret: `mock_pi_secret_${Date.now()}_${Math.random().toString(36).substring(7)}`,
    mock: true
  });
});

// @desc    Create Razorpay Order (Mockable fallback)
// @route   POST /api/orders/razorpay-order
// @access  Private
const createRazorpayOrder = asyncHandler(async (req, res) => {
  const { amount } = req.body;

  if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
    try {
      const Razorpay = require('razorpay');
      const instance = new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET
      });
      const order = await instance.orders.create({
        amount: Math.round(amount * 100),
        currency: 'INR',
        receipt: `receipt_${Date.now()}`
      });
      return res.json({ success: true, order });
    } catch (err) {
      console.error('Razorpay error:', err.message);
    }
  }

  res.json({
    success: true,
    order: {
      id: `order_mock_${Date.now()}`,
      amount: Math.round(amount * 100),
      currency: 'INR'
    },
    mock: true
  });
});

module.exports = {
  createOrder,
  getOrderById,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  createStripePaymentIntent,
  createRazorpayOrder
};
