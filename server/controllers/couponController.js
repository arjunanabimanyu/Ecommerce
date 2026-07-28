const Coupon = require('../models/Coupon');
const Cart = require('../models/Cart');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Validate & Apply Coupon to Cart
// @route   POST /api/coupons/validate
// @access  Private
const validateCoupon = asyncHandler(async (req, res) => {
  const { code, cartTotal } = req.body;

  const coupon = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });

  if (!coupon) {
    res.status(404);
    throw new Error('Invalid or expired coupon code');
  }

  if (new Date() > new Date(coupon.expiryDate)) {
    res.status(400);
    throw new Error('This coupon has expired');
  }

  if (cartTotal < coupon.minPurchase) {
    res.status(400);
    throw new Error(`Minimum purchase amount of $${coupon.minPurchase} required for this coupon`);
  }

  let discountAmount = 0;
  if (coupon.discountType === 'percentage') {
    discountAmount = (cartTotal * coupon.discountAmount) / 100;
  } else {
    discountAmount = coupon.discountAmount;
  }

  // Update Cart
  await Cart.findOneAndUpdate(
    { user: req.user._id },
    { couponCode: coupon.code, discountPercentage: coupon.discountType === 'percentage' ? coupon.discountAmount : 0 }
  );

  res.json({
    success: true,
    message: 'Coupon applied successfully!',
    coupon: {
      code: coupon.code,
      discountType: coupon.discountType,
      discountValue: coupon.discountAmount,
      calculatedDiscount: Math.min(discountAmount, cartTotal)
    }
  });
});

// @desc    Get all coupons (Admin)
// @route   GET /api/coupons
// @access  Private/Admin
const getCoupons = asyncHandler(async (req, res) => {
  const coupons = await Coupon.find({}).sort({ createdAt: -1 });
  res.json({ success: true, data: coupons });
});

// @desc    Create coupon (Admin)
// @route   POST /api/coupons
// @access  Private/Admin
const createCoupon = asyncHandler(async (req, res) => {
  const { code, discountType, discountAmount, minPurchase, expiryDate } = req.body;

  const existing = await Coupon.findOne({ code: code.toUpperCase() });
  if (existing) {
    res.status(400);
    throw new Error('Coupon code already exists');
  }

  const coupon = await Coupon.create({
    code: code.toUpperCase(),
    discountType: discountType || 'percentage',
    discountAmount,
    minPurchase: minPurchase || 0,
    expiryDate: expiryDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
  });

  res.status(201).json({ success: true, data: coupon });
});

// @desc    Delete coupon (Admin)
// @route   DELETE /api/coupons/:id
// @access  Private/Admin
const deleteCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findById(req.params.id);
  if (!coupon) {
    res.status(404);
    throw new Error('Coupon not found');
  }

  await coupon.deleteOne();
  res.json({ success: true, message: 'Coupon deleted successfully' });
});

module.exports = {
  validateCoupon,
  getCoupons,
  createCoupon,
  deleteCoupon
};
