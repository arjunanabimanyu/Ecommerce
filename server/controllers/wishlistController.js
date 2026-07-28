const Wishlist = require('../models/Wishlist');
const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Get user wishlist
// @route   GET /api/wishlist
// @access  Private
const getWishlist = asyncHandler(async (req, res) => {
  let wishlist = await Wishlist.findOne({ user: req.user._id }).populate('products');

  if (!wishlist) {
    wishlist = await Wishlist.create({ user: req.user._id, products: [] });
  }

  res.json({ success: true, data: wishlist });
});

// @desc    Toggle product in wishlist
// @route   POST /api/wishlist/toggle
// @access  Private
const toggleWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.body;

  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  let wishlist = await Wishlist.findOne({ user: req.user._id });
  if (!wishlist) {
    wishlist = new Wishlist({ user: req.user._id, products: [] });
  }

  const existsIndex = wishlist.products.findIndex(
    (id) => id.toString() === productId
  );

  let added = false;
  if (existsIndex > -1) {
    wishlist.products.splice(existsIndex, 1);
  } else {
    wishlist.products.push(productId);
    added = true;
  }

  await wishlist.save();
  wishlist = await wishlist.populate('products');

  res.json({
    success: true,
    added,
    message: added ? 'Added to wishlist' : 'Removed from wishlist',
    data: wishlist
  });
});

module.exports = {
  getWishlist,
  toggleWishlist
};
