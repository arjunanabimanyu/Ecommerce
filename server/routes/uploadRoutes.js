const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');
const cloudinary = require('../config/cloudinary');
const asyncHandler = require('../utils/asyncHandler');
const fs = require('fs');

// @desc    Upload image file (Cloudinary if configured, otherwise local server storage)
// @route   POST /api/upload
// @access  Public / Private
router.post('/', upload.single('image'), asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('Please upload an image file');
  }

  // Check if Cloudinary credentials exist
  if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY) {
    try {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'shopsphere'
      });
      // Delete temporary local file
      if (fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      return res.json({
        success: true,
        url: result.secure_url,
        message: 'Image uploaded to Cloudinary successfully'
      });
    } catch (err) {
      console.error('Cloudinary Upload Error:', err.message);
    }
  }

  // Fallback to local static upload folder URL
  const localUrl = `/uploads/${req.file.filename}`;
  res.json({
    success: true,
    url: localUrl,
    message: 'Image uploaded locally to server successfully'
  });
}));

module.exports = router;
