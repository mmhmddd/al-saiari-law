const cloudinary = require('cloudinary').v2;
const env = require('./environment');

if (env.cloudinary.cloudName && env.cloudinary.cloudName === env.cloudinary.apiKey) {
  // eslint-disable-next-line no-console
  console.error('[Cloudinary] CLOUDINARY_CLOUD_NAME matches CLOUDINARY_API_KEY. Set it to the cloud name shown in the Cloudinary console; uploads will fail until corrected.');
}

cloudinary.config({
  cloud_name: env.cloudinary.cloudName,
  api_key: env.cloudinary.apiKey,
  api_secret: env.cloudinary.apiSecret,
  secure: true,
});

module.exports = cloudinary;
