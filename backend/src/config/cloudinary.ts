import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';

dotenv.config();

// Debug: Log if keys are present (do not log actual secrets)
const isConfigured = !!(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET);
console.log(`Cloudinary Configuration Status: ${isConfigured ? '✅ Loaded' : '❌ Missing Credentials'}`);
if (!isConfigured) {
    console.log('Missing: ', 
        !process.env.CLOUDINARY_CLOUD_NAME ? 'CLOUD_NAME ' : '',
        !process.env.CLOUDINARY_API_KEY ? 'API_KEY ' : '',
        !process.env.CLOUDINARY_API_SECRET ? 'API_SECRET ' : ''
    );
}

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadImage = async (imagePathOrBase64: string) => {
  if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
      throw new Error('Cloudinary credentials are missing in Environment Variables. Please set CLOUDINARY_CLOUD_NAME, API_KEY, and API_SECRET.');
  }

  try {
    const result = await cloudinary.uploader.upload(imagePathOrBase64, {
      folder: 'mithawala_sweets',
    });
    return result.secure_url;
  } catch (error: any) {
    console.error('Cloudinary Upload Error:', error);
    throw new Error('Cloudinary Upload Failed: ' + (error.message || 'Unknown error'));
  }
};
