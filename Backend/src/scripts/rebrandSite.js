require('dotenv').config();

const mongoose = require('mongoose');
const env = require('../config/environment');
const Article = require('../models/Article');
const Homepage = require('../models/Homepage');
const Notification = require('../models/Notification');
const Service = require('../models/Service');
const SiteSettings = require('../models/SiteSettings');

const models = [Article, Homepage, Notification, Service, SiteSettings];
const excludedKeys = new Set([
  '_id', 'author', 'createdAt', 'updatedAt', 'slug',
  'image', 'featuredImage', 'logo', 'publicId', 'password',
]);

function replaceLegacyBrand(value) {
  if (value instanceof mongoose.Types.ObjectId) return value;
  if (typeof value === 'string') {
    return value
      .replace(/\bAl\s+Saiari\s+(?:Law\s+Firm|Lawyers?\s*(?:&|and)\s*Legal\s*Consultants)\b/gi, 'Tadeed Law')
      .replace(/\bAl\s+Saiari\b/gi, 'Tadeed Law')
      .replace(/\bALSAIARI\b/gi, 'TADEED')
      .replace(/شركة السياري للمحاماة والاستشارات القانونية/g, 'Tadeed Law')
      .replace(/شركة السياري للمحاماة/g, 'Tadeed Law')
      .replace(/شركة السياري/g, 'Tadeed Law')
      .replace(/السياري/g, 'Tadeed Law')
      .replace(/https?:\/\/(?:www\.)?alsaiarilaw\.com/gi, 'https://tadeedlaw.com');
  }

  if (Array.isArray(value)) return value.map(replaceLegacyBrand);
  if (!value || typeof value !== 'object' || value instanceof Date || Buffer.isBuffer(value)) return value;

  return Object.fromEntries(Object.entries(value).map(([key, child]) => [
    key,
    excludedKeys.has(key) ? child : replaceLegacyBrand(child),
  ]));
}

async function rebrandModel(Model) {
  const documents = await Model.find({});
  let updated = 0;

  for (const document of documents) {
    const before = document.toObject();
    const after = replaceLegacyBrand(before);
    let changed = false;

    for (const [key, value] of Object.entries(after)) {
      if (excludedKeys.has(key) || key === '__v') continue;
      if (JSON.stringify(before[key]) !== JSON.stringify(value)) {
        document.set(key, value);
        changed = true;
      }
    }

    if (changed) {
      await document.save();
      updated += 1;
    }
  }

  return updated;
}

async function main() {
  await mongoose.connect(env.mongodbUri);
  const counts = {};

  for (const Model of models) {
    counts[Model.collection.collectionName] = await rebrandModel(Model);
  }

  const settings = await SiteSettings.findOne({ singletonKey: 'site_settings' });
  if (settings) {
    for (const language of ['en', 'ar', 'zh']) {
      if (settings.siteName) settings.siteName[language] = 'Tadeed Law';
    }
    settings.logo = {
      url: `${env.clientUrl}/assets/brand/tadeed-law-logo.png`,
      publicId: null,
    };
    await settings.save();
  }

  process.stdout.write(`Tadeed Law content migration complete: ${JSON.stringify(counts)}\n`);
}

main()
  .catch((error) => {
    process.stderr.write(`Tadeed Law content migration failed: ${error.message}\n`);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
