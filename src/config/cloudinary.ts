import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary-v2';
import multer from 'multer';
import { requireEnv } from '../utils/tshelpers.js';

let configured = false;

function ensureCloudinaryConfigured() {
  if (configured) return;
  cloudinary.config({
    cloud_name: requireEnv('CLOUDINARY_CLOUD_NAME'),
    api_key: requireEnv('CLOUDINARY_API_KEY'),
    api_secret: requireEnv('CLOUDINARY_API_SECRET'),
  });
  configured = true;
}

const storage = new CloudinaryStorage({
  cloudinary: cloudinary as any,
  params: async () => {
    ensureCloudinaryConfigured();
    return {
      folder: 'SLL_app', // optional folder in Cloudinary
      allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'pdf'],
      resource_type: 'auto',
      transformation: [{ width: 1000, crop: 'limit' }], // optional resize
    };
  },
});

export const upload = multer({
  limits: { fileSize: 100 * 1024 * 1024 },
  storage: storage,
});
export { cloudinary };
