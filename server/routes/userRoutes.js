const express = require('express');
const router = express.Router();
const {
  updateUserProfile,
  addAddress,
  deleteAddress
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.put('/profile', updateUserProfile);
router.post('/address', addAddress);
router.delete('/address/:addressId', deleteAddress);

module.exports = router;
