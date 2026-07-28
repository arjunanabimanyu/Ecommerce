const Brand = require('../models/Brand');
const asyncHandler = require('../utils/asyncHandler');
const slugify = require('slugify');

// @desc    Get all brands
// @route   GET /api/brands
// @access  Public
const getBrands = asyncHandler(async (req, res) => {
  const brands = await Brand.find({}).sort({ name: 1 });
  res.json({ success: true, data: brands });
});

// @desc    Create brand (Admin)
// @route   POST /api/brands
// @access  Private/Admin
const createBrand = asyncHandler(async (req, res) => {
  const { name, logo, description } = req.body;

  const brandExists = await Brand.findOne({ name });
  if (brandExists) {
    res.status(400);
    throw new Error('Brand already exists');
  }

  const slug = slugify(name, { lower: true, strict: true });

  const brand = await Brand.create({
    name,
    slug,
    logo: logo || 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=300',
    description
  });

  res.status(201).json({ success: true, data: brand });
});

// @desc    Update brand (Admin)
// @route   PUT /api/brands/:id
// @access  Private/Admin
const updateBrand = asyncHandler(async (req, res) => {
  let brand = await Brand.findById(req.params.id);
  if (!brand) {
    res.status(404);
    throw new Error('Brand not found');
  }

  if (req.body.name) {
    req.body.slug = slugify(req.body.name, { lower: true, strict: true });
  }

  brand = await Brand.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ success: true, data: brand });
});

// @desc    Delete brand (Admin)
// @route   DELETE /api/brands/:id
// @access  Private/Admin
const deleteBrand = asyncHandler(async (req, res) => {
  const brand = await Brand.findById(req.params.id);
  if (!brand) {
    res.status(404);
    throw new Error('Brand not found');
  }

  await brand.deleteOne();
  res.json({ success: true, message: 'Brand deleted successfully' });
});

module.exports = {
  getBrands,
  createBrand,
  updateBrand,
  deleteBrand
};
