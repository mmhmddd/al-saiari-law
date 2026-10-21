const mongoose = require('mongoose');

const consultationSchema = new mongoose.Schema(
  {
    // User-entered — kept exactly as submitted, never translated.
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: 100,
    },
    phone: {
      type: String,
      required: [true, 'Phone is required'],
      trim: true,
      maxlength: 30,
    },
    // References the actual Service document rather than storing a
    // translated string, so the Angular frontend can display
    // service.title.en or service.title.ar depending on the active
    // language without risking duplicated/inconsistent service names.
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      default: null,
    },
    preferredDate: {
      type: String, // stored as provided (YYYY-MM-DD) — validated at the API layer
      trim: true,
      default: null,
    },
    preferredTime: {
      type: String,
      trim: true,
      default: null,
    },
    dispute: {
      hasActiveDispute: { type: Boolean, default: false },
      type: { type: String, enum: ['commercial', 'labor', 'real-estate', 'family', 'administrative', 'other', null], trim: true, maxlength: 80, default: null },
      voiceNote: {
        url: { type: String, default: null },
        publicId: { type: String, default: null },
        mimeType: { type: String, default: null },
        fileName: { type: String, default: null },
        durationSeconds: { type: Number, default: null },
        // Used as a durable fallback if external media storage is unavailable.
        // Kept out of normal queries so consultation lists stay lightweight.
        data: { type: Buffer, select: false, default: undefined },
        // Base64 fallback avoids driver/Mongoose Buffer casting differences
        // while keeping the payload excluded from normal consultation queries.
        dataBase64: { type: String, select: false, default: undefined },
      },
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'completed', 'cancelled'],
      default: 'new',
      index: true,
    },
  },
  { timestamps: true },
);

consultationSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Consultation', consultationSchema);
