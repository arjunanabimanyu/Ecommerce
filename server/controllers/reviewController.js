const Review = require('../models/Review');
const Product = require('../models/Product');
const Order = require('../models/Order');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Get reviews for a product
// @route   GET /api/reviews/product/:productId
// @access  Public
const getProductReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ product: req.params.productId }).sort({ createdAt: -1 });
  res.json({ success: true, count: reviews.length, data: reviews });
});

// @desc    Add review for a product
// @route   POST /api/reviews
// @access  Private
const createReview = asyncHandler(async (req, res) => {
  const { productId, rating, comment } = req.body;

  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const alreadyReviewed = await Review.findOne({
    product: productId,
    user: req.user._id
  });

  if (alreadyReviewed) {
    res.status(400);
    throw new Error('You have already reviewed this product');
  }

  // Check if user purchased this product for verified badge
  const userOrder = await Order.findOne({
    user: req.user._id,
    'orderItems.product': productId,
    orderStatus: 'Delivered'
  });

  const review = await Review.create({
    user: req.user._id,
    userName: req.user.name,
    userAvatar: req.user.avatar,
    product: productId,
    rating: Number(rating),
    comment,
    isVerifiedPurchase: !!userOrder
  });

  // Update Product average rating
  const reviews = await Review.find({ product: productId });
  product.numReviews = reviews.length;
  product.rating =
    reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;

  await product.save();

  res.status(201).json({ success: true, data: review });
});

// @desc    Delete review (Admin or owner)
// @route   DELETE /api/reviews/:id
// @access  Private
const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);

  if (!review) {
    res.status(404);
    throw new Error('Review not found');
  }

  if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to delete this review');
  }

  const productId = review.product;
  await review.deleteOne();

  // Recalculate product rating
  const product = await Product.findById(productId);
  if (product) {
    const reviews = await Review.find({ product: productId });
    product.numReviews = reviews.length;
    product.rating = reviews.length === 0
      ? 0
      : reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;
    await product.save();
  }

  res.json({ success: true, message: 'Review deleted' });
});

module.exports = {
  getProductReviews,
  createReview,
  deleteReview
};
