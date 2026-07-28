const Product = require('../models/Product');
const Category = require('../models/Category');
const asyncHandler = require('../utils/asyncHandler');
const slugify = require('slugify');

// @desc    Get all products with searching, filtering, sorting, pagination
// @route   GET /api/products
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 12;

  let filterObj = {};

  // Category Filtering - Matches slugs like 'fashion-apparel' to 'Fashion & Apparel'
  if (req.query.category && req.query.category !== 'all') {
    const rawCat = req.query.category.trim();
    const catDoc = await Category.findOne({
      $or: [
        { slug: rawCat.toLowerCase() },
        { name: { $regex: new RegExp(`^${rawCat}$`, 'i') } }
      ]
    });

    if (catDoc) {
      filterObj.category = catDoc.name;
    } else {
      const searchTerm = rawCat.replace(/-/g, '.*');
      filterObj.category = { $regex: new RegExp(searchTerm, 'i') };
    }
  }

  // Brand Filtering
  if (req.query.brand && req.query.brand !== 'all') {
    filterObj.brand = { $regex: new RegExp(req.query.brand, 'i') };
  }

  // Price Range Filtering
  if (req.query.minPrice || req.query.maxPrice) {
    filterObj.price = {};
    if (req.query.minPrice) filterObj.price.$gte = Number(req.query.minPrice);
    if (req.query.maxPrice) filterObj.price.$lte = Number(req.query.maxPrice);
  }

  // Rating Filtering
  if (req.query.minRating) {
    filterObj.rating = { $gte: Number(req.query.minRating) };
  }

  // Stock Availability Filtering
  if (req.query.inStock === 'true') {
    filterObj.stock = { $gt: 0 };
  }

  // Search Query
  if (req.query.search) {
    filterObj.$or = [
      { name: { $regex: req.query.search, $options: 'i' } },
      { description: { $regex: req.query.search, $options: 'i' } },
      { brand: { $regex: req.query.search, $options: 'i' } },
      { category: { $regex: req.query.search, $options: 'i' } }
    ];
  }

  // Sorting
  let sortObj = { createdAt: -1 };
  if (req.query.sort) {
    switch (req.query.sort) {
      case 'price-asc':
        sortObj = { price: 1 };
        break;
      case 'price-desc':
        sortObj = { price: -1 };
        break;
      case 'rating':
        sortObj = { rating: -1 };
        break;
      case 'newest':
        sortObj = { createdAt: -1 };
        break;
      default:
        sortObj = { createdAt: -1 };
    }
  }

  const totalProducts = await Product.countDocuments(filterObj);
  const totalPages = Math.ceil(totalProducts / limit);

  const products = await Product.find(filterObj)
    .sort(sortObj)
    .skip((page - 1) * limit)
    .limit(limit);

  res.json({
    success: true,
    count: products.length,
    totalProducts,
    totalPages,
    currentPage: page,
    data: products
  });
});

// @desc    Get product details by ID or Slug
// @route   GET /api/products/:idOrSlug
// @access  Public
const getProductByIdOrSlug = asyncHandler(async (req, res) => {
  const param = req.params.idOrSlug;
  const isObjectId = param.match(/^[0-9a-fA-F]{24}$/);

  const product = isObjectId
    ? await Product.findById(param)
    : await Product.findOne({ slug: param });

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  res.json({
    success: true,
    data: product
  });
});

// @desc    Get featured products
// @route   GET /api/products/featured
// @access  Public
const getFeaturedProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ isFeatured: true }).limit(8);
  res.json({ success: true, data: products });
});

// @desc    Get trending products
// @route   GET /api/products/trending
// @access  Public
const getTrendingProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ isTrending: true }).limit(8);
  res.json({ success: true, data: products });
});

// @desc    Get bestseller products
// @route   GET /api/products/bestsellers
// @access  Public
const getBestsellerProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ isBestseller: true }).limit(8);
  res.json({ success: true, data: products });
});

// @desc    Create a product (Admin)
// @route   POST /api/products
// @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
  const {
    name,
    description,
    details,
    price,
    discountPrice,
    category,
    brand,
    stock,
    images,
    specifications,
    isFeatured,
    isTrending,
    isBestseller
  } = req.body;

  const slug = slugify(name, { lower: true, strict: true }) + '-' + Date.now();
  const sku = 'SKU-' + Math.floor(100000 + Math.random() * 900000);

  const product = await Product.create({
    name,
    slug,
    sku,
    description,
    details: details || description,
    price,
    discountPrice: discountPrice || 0,
    category,
    brand,
    stock,
    images: images || ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'],
    specifications: specifications || [],
    isFeatured: isFeatured || false,
    isTrending: isTrending || false,
    isBestseller: isBestseller || false
  });

  res.status(201).json({ success: true, data: product });
});

// @desc    Update a product (Admin)
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
  let product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  if (req.body.name) {
    req.body.slug = slugify(req.body.name, { lower: true, strict: true });
  }

  product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  res.json({ success: true, data: product });
});

// @desc    Delete a product (Admin)
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  await product.deleteOne();
  res.json({ success: true, message: 'Product deleted successfully' });
});

module.exports = {
  getProducts,
  getProductByIdOrSlug,
  getFeaturedProducts,
  getTrendingProducts,
  getBestsellerProducts,
  createProduct,
  updateProduct,
  deleteProduct
};
