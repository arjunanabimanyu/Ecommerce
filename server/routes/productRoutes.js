const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductByIdOrSlug,
  getFeaturedProducts,
  getTrendingProducts,
  getBestsellerProducts,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/featured', getFeaturedProducts);
router.get('/trending', getTrendingProducts);
router.get('/bestsellers', getBestsellerProducts);

router.route('/')
  .get(getProducts)
  .post(protect, admin, createProduct);

router.route('/:idOrSlug')
  .get(getProductByIdOrSlug);

router.route('/:id')
  .put(protect, admin, updateProduct)
  .delete(protect, admin, deleteProduct);

module.exports = router;
