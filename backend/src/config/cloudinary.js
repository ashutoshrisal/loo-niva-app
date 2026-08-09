const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');
require('dotenv').config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Validate Cloudinary configuration at startup so missing credentials on the
// hosting platform (e.g. Render) are surfaced immediately instead of failing
// later as a generic 500 on upload. Never log the secret values themselves.
if (
  !process.env.CLOUDINARY_CLOUD_NAME ||
  !process.env.CLOUDINARY_API_KEY ||
  !process.env.CLOUDINARY_API_SECRET
) {
  console.error(
    '[Cloudinary] INCOMPLETE CONFIGURATION: CLOUDINARY_CLOUD_NAME, ' +
    'CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET must all be set in the ' +
    'environment (Render Service -> Environment). Uploads will fail until set.'
  );
}

// Restrict uploads to safe, expected file types & a sane size limit.
const ALLOWED_MIME = [
  'image/jpeg', 'image/png', 'image/webp', 'image/gif',
  'video/mp4', 'video/quicktime',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
];

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'loo-niva',
    resource_type: 'auto',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'gif', 'mp4', 'mov', 'pdf', 'doc', 'docx', 'xls', 'xlsx'],
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 }, // 25MB
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_MIME.includes(file.mimetype)) {
      return cb(new Error('Unsupported file type'), false);
    }
    cb(null, true);
  },
});

module.exports = { cloudinary, upload };
