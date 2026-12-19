const streamifier = require('streamifier');
const cloudinary = require('../config/cloudinary');
const AppError = require('../utils/AppError');
const env = require('../config/environment');

const DEFAULT_FOLDER = 'tadeed-law';

/**
 * Uploads a file buffer (from multer memory storage) to Cloudinary.
 * @param {Buffer} buffer
 * @param {object} options - { folder }
 * @returns {Promise<{url: string, publicId: string}>}
 */
function uploadImage(buffer, { folder = DEFAULT_FOLDER } = {}) {
  const missingConfig = ['cloudName', 'apiKey', 'apiSecret'].filter((key) => !env.cloudinary[key] || !env.cloudinary[key].trim());
  if (missingConfig.length) {
    throw new AppError('Image storage is not configured. Check the CLOUDINARY_* settings in the backend environment.', 503);
  }
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'image',
        // The callback handles failures explicitly, so suppress the SDK's auxiliary promise.
        disable_promises: true,
        transformation: [{ quality: 'auto', fetch_format: 'auto' }],
      },
      (error, result) => {
        if (error) {
          const status = error.http_code || error.statusCode || null;
          const secrets = [env.cloudinary.apiKey, env.cloudinary.apiSecret, env.cloudinary.cloudName].filter(Boolean);
          let providerMessage = status === 403
            ? 'HTTP 403: Cloudinary disallowed this upload. Check upload restrictions and account access for the configured product environment.'
            : String(error.message || 'Cloudinary returned an unspecified upload error');
          for (const secret of secrets) providerMessage = providerMessage.split(secret).join('[redacted]');
          // Log only the sanitized provider response; never log credentials, image bytes, or request headers.
          // eslint-disable-next-line no-console
          console.error('[Cloudinary] Image upload failed:', JSON.stringify({
            httpCode: status,
            name: error.name || 'CloudinaryError',
            message: providerMessage,
          }));
          return reject(new AppError(status === 403 ? 'Cloudinary denied the upload (HTTP 403). Check upload restrictions and account access for the configured product environment.' : 'Cloudinary could not store the image. Check the backend log for the sanitized provider error.', 502));
        }
        return resolve({ url: result.secure_url, publicId: result.public_id });
      },
    );
    streamifier.createReadStream(buffer).pipe(uploadStream);
  });
}

function uploadAudio(buffer, { folder = `${DEFAULT_FOLDER}/consultations`, mimeType, fileName } = {}) {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'video',
        type: 'upload',
        use_filename: false,
        // The callback handles failures explicitly, so suppress the SDK's auxiliary promise.
        disable_promises: true,
      },
      (error, result) => {
        if (error) {
          // eslint-disable-next-line no-console
          console.error('[Cloudinary] Audio upload failed:', error.message || 'Unknown provider error');
          return reject(new AppError('Audio upload failed', 502));
        }
        return resolve({
          url: result.secure_url,
          publicId: result.public_id,
          mimeType,
          fileName,
        });
      },
    );
    streamifier.createReadStream(buffer).pipe(uploadStream);
  });
}

/**
 * Deletes an image from Cloudinary by its publicId.
 * Never throws on "not found" — treats it as already deleted.
 */
async function deleteImage(publicId) {
  if (!publicId) return;
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    // Log but don't block the request — a stale Cloudinary asset
    // is not worth failing the user's operation over.
    // eslint-disable-next-line no-console
    console.error(`[Cloudinary] Failed to delete asset ${publicId}:`, error.message);
  }
}

async function deleteAudio(publicId) {
  if (!publicId) return;
  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: 'video' });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`[Cloudinary] Failed to delete audio asset ${publicId}:`, error.message);
  }
}

/**
 * Replaces an existing image: uploads the new one, then deletes the old one.
 * @param {Buffer} buffer - new file buffer
 * @param {string|null} oldPublicId - publicId of the image being replaced
 * @param {object} options - { folder }
 */
async function replaceImage(buffer, oldPublicId, options = {}) {
  const uploaded = await uploadImage(buffer, options);
  if (oldPublicId) {
    await deleteImage(oldPublicId);
  }
  return uploaded;
}

module.exports = { uploadImage, uploadAudio, deleteImage, deleteAudio, replaceImage };
