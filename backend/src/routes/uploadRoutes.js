const express = require('express');
const { authenticate } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');

const router = express.Router();
router.use(authenticate);

// POST /api/upload  (multipart/form-data, field name: "file")
// Returns the Cloudinary URL to be saved against a project/activity/gallery/document record.
router.post('/', (req, res) => {
  upload.single('file')(req, res, (err) => {
    if (err) {
      // Surface multer / CloudinaryStorage errors clearly (status 400 for
      // validation, 500 for storage/backend failures) and log the full cause
      // server-side so Render logs reveal the exact failure without exposing
      // secrets to the client.
      console.error('[Upload] multer/Cloudinary error:', err.message);
      const status = err.code === 'LIMIT_FILE_SIZE' ? 400 : err.statusCode || 500;
      return res.status(status).json({
        success: false,
        message: err.message || 'File upload failed',
        code: err.code || 'UPLOAD_ERROR',
      });
    }

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    res.status(201).json({
      success: true,
      data: { url: req.file.path, public_id: req.file.filename },
    });
  });
});

module.exports = router;
