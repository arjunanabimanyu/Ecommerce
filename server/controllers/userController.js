const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Update user profile details
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  user.name = req.body.name || user.name;
  user.email = req.body.email || user.email;
  if (req.body.avatar) user.avatar = req.body.avatar;

  if (req.body.password) {
    user.password = req.body.password;
  }

  const updatedUser = await user.save();

  res.json({
    success: true,
    data: {
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      avatar: updatedUser.avatar,
      role: updatedUser.role,
      addresses: updatedUser.addresses
    }
  });
});

// @desc    Add shipping address to user profile
// @route   POST /api/users/address
// @access  Private
const addAddress = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  const { title, street, city, state, zipCode, country, phone, isDefault } = req.body;

  if (isDefault) {
    user.addresses.forEach((addr) => (addr.isDefault = false));
  }

  user.addresses.push({
    title: title || 'Home',
    street,
    city,
    state,
    zipCode,
    country: country || 'United States',
    phone,
    isDefault: isDefault || user.addresses.length === 0
  });

  await user.save();
  res.status(201).json({ success: true, data: user.addresses });
});

// @desc    Delete shipping address
// @route   DELETE /api/users/address/:addressId
// @access  Private
const deleteAddress = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  user.addresses = user.addresses.filter(
    (addr) => addr._id.toString() !== req.params.addressId
  );

  await user.save();
  res.json({ success: true, data: user.addresses });
});

module.exports = {
  updateUserProfile,
  addAddress,
  deleteAddress
};
