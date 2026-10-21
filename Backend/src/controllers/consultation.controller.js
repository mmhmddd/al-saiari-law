const Consultation = require('../models/Consultation');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');
const { success, buildPagination } = require('../utils/apiResponse');
const { notifyNewConsultation } = require('../services/notification.service');
const { sendConsultationNotification } = require('../services/email.service');
const cloudinaryService = require('../services/cloudinary.service');

/**
 * POST /api/consultations (public)
 *
 * `service` is now a reference to an actual Service document rather
 * than a free-text string, so the requested service is always
 * consistent with the CMS and can be displayed in whichever language
 * the Angular frontend is currently using (service.title.en /
 * service.title.ar), without any duplicated/inconsistent naming.
 *
 * Important architecture note: the consultation MUST be saved first
 * and the booking response returned as a success regardless of what
 * happens with the notification or email afterward. Neither of those
 * side effects may cause the booking itself to fail or disappear.
 */
exports.createConsultation = catchAsync(async (req, res) => {
  const { name, phone, service, preferredDate, preferredTime, hasDispute, disputeType, audioDurationSeconds } = req.body;
  const consultation = await Consultation.create({
    name,
    phone,
    service: service || null,
    preferredDate,
    preferredTime,
    dispute: {
      hasActiveDispute: hasDispute === 'yes',
      type: hasDispute === 'yes' ? disputeType : null,
      voiceNote: null,
    },
  });

  // A third-party media outage must not discard a valid consultation request.
  // The booking is already saved; attach the voice note when Cloudinary accepts it.
  let audioSaved = !req.file;
  if (req.file) {
    let uploadedAudio;
    let voiceNote;
    try {
      uploadedAudio = await cloudinaryService.uploadAudio(req.file.buffer, {
        mimeType: req.file.mimetype,
        fileName: req.file.originalname,
      });
      voiceNote = {
        ...uploadedAudio,
        durationSeconds: audioDurationSeconds && Number.isFinite(Number(audioDurationSeconds)) ? Number(audioDurationSeconds) : null,
      };
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('[Consultation] Cloudinary rejected the voice note; storing it in MongoDB instead.');
      voiceNote = {
        url: null,
        publicId: null,
        mimeType: req.file.mimetype,
        fileName: req.file.originalname,
        durationSeconds: audioDurationSeconds && Number.isFinite(Number(audioDurationSeconds)) ? Number(audioDurationSeconds) : null,
        dataBase64: req.file.buffer.toString('base64'),
      };
    }

    try {
      consultation.dispute.voiceNote = voiceNote;
      await consultation.save();
      audioSaved = true;
      // eslint-disable-next-line no-console
      console.info(`[Consultation] Voice note stored for ${consultation.id}: ${req.file.size} bytes (${req.file.mimetype}).`);
    } catch (error) {
      if (uploadedAudio?.publicId) await cloudinaryService.deleteAudio(uploadedAudio.publicId);
      // The booking itself remains saved even if voice-note persistence fails.
      // eslint-disable-next-line no-console
      console.error('[Consultation] Booking saved, but its voice note could not be persisted.');
    }
  }

  // Populate the service's bilingual title so the notification/email
  // can reference it by name without a second round trip inside those
  // services. Populate failures (e.g. a stale/deleted service id)
  // must never block the booking response below.
  let populatedConsultation = consultation;
  try {
    populatedConsultation = await consultation.populate('service', 'title');
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('[Consultation] Failed to populate service reference:', err.message);
  }

  // Fire-and-forget: internal notification and admin email.
  // Both services already catch their own errors internally so a
  // failure here can never roll back or block the response below.
  notifyNewConsultation(populatedConsultation).catch(() => {});
  sendConsultationNotification(populatedConsultation).catch(() => {});

  const responseConsultation = consultation.toObject();
  if (responseConsultation.dispute?.voiceNote) {
    delete responseConsultation.dispute.voiceNote.data;
    delete responseConsultation.dispute.voiceNote.dataBase64;
  }

  return success(res, {
    message: 'Your consultation request has been received. We will contact you shortly.',
    statusCode: 201,
    data: { consultation: responseConsultation, audioSaved },
  });
});

/**
 * GET /api/admin/consultations
 * Supports: status, service, date, page, limit
 * `service` populated with its bilingual title so the admin dashboard
 * can display it in whichever language the admin is using.
 */
exports.getConsultations = catchAsync(async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);
  const { status, service, date } = req.query;

  const filter = {};
  if (status) filter.status = status;
  if (service) filter.service = service;
  if (date) filter.preferredDate = date;

  const [items, total] = await Promise.all([
    Consultation.find(filter)
      .populate('service', 'title')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Consultation.countDocuments(filter),
  ]);

  return success(res, {
    message: 'Consultations retrieved successfully',
    data: { items, pagination: buildPagination({ page, limit, total }) },
  });
});

/**
 * GET /api/admin/consultations/analytics?days=7|30|90
 * Returns a compact daily series and status breakdown for the dashboard.
 */
exports.getConsultationAnalytics = catchAsync(async (req, res) => {
  const requestedDays = Number.parseInt(req.query.days, 10);
  const days = [7, 30, 90].includes(requestedDays) ? requestedDays : 30;
  const start = new Date();
  start.setUTCHours(0, 0, 0, 0);
  start.setUTCDate(start.getUTCDate() - (days - 1));

  const [daily, statuses] = await Promise.all([
    Consultation.aggregate([
      { $match: { createdAt: { $gte: start } } },
      { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt', timezone: 'UTC' } }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]),
    Consultation.aggregate([
      { $match: { createdAt: { $gte: start } } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]),
  ]);

  return success(res, {
    message: 'Consultation analytics retrieved successfully',
    data: { days, daily, statuses, since: start.toISOString() },
  });
});

/**
 * GET /api/admin/consultations/:id
 */
exports.getConsultationById = catchAsync(async (req, res, next) => {
  const consultation = await Consultation.findById(req.params.id)
    .select('+dispute.voiceNote.data +dispute.voiceNote.dataBase64')
    .populate('service', 'title');
  if (!consultation) return next(new AppError('Consultation not found.', 404));
  const result = consultation.toObject();
  const voiceNote = result.dispute?.voiceNote;
  if (voiceNote) {
    const audio = voiceNote.dataBase64
      ? Buffer.from(voiceNote.dataBase64, 'base64')
      : voiceNote.data;
    voiceNote.available = Boolean(audio || voiceNote.url);
    delete voiceNote.data;
    delete voiceNote.dataBase64;
  }
  return success(res, { message: 'Consultation retrieved successfully', data: { consultation: result } });
});

/**
 * GET /api/admin/consultations/:id/audio
 * Streams fallback recordings through the authenticated admin API.
 */
exports.getConsultationAudio = catchAsync(async (req, res, next) => {
  const consultation = await Consultation.findById(req.params.id)
    .select('+dispute.voiceNote.data +dispute.voiceNote.dataBase64');
  if (!consultation) return next(new AppError('Consultation not found.', 404));

  const voiceNote = consultation.dispute?.voiceNote;
  if (!voiceNote) return next(new AppError('No voice recording is attached.', 404));

  let audio = voiceNote.dataBase64
    ? Buffer.from(voiceNote.dataBase64, 'base64')
    : voiceNote.data;
  if (!audio && voiceNote.url?.startsWith('data:')) {
    const encoded = voiceNote.url.split(',')[1];
    if (encoded) audio = Buffer.from(encoded, 'base64');
  }
  if (!audio && voiceNote.url && !voiceNote.url.startsWith('data:')) {
    return res.redirect(302, voiceNote.url);
  }
  if (!audio) return next(new AppError('Voice recording is unavailable.', 404));

  if (!Buffer.isBuffer(audio)) {
    audio = typeof audio.value === 'function' ? audio.value(true) : Buffer.from(audio);
  }
  const mimeType = voiceNote.mimeType || 'audio/webm';
  // eslint-disable-next-line no-console
  console.info(`[Consultation] Serving voice recording ${consultation.id}: ${audio.length} bytes (${mimeType}).`);
  res.set({
    'Content-Type': mimeType,
    'Content-Length': String(audio.length),
    'Content-Disposition': 'inline',
    'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  return res.status(200).send(audio);
});

/**
 * PATCH /api/admin/consultations/:id/status
 */
exports.updateConsultationStatus = catchAsync(async (req, res, next) => {
  const consultation = await Consultation.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true, runValidators: true },
  ).populate('service', 'title');
  if (!consultation) return next(new AppError('Consultation not found.', 404));
  return success(res, { message: 'Consultation status updated successfully', data: { consultation } });
});

/**
 * DELETE /api/admin/consultations/:id
 */
exports.deleteConsultation = catchAsync(async (req, res, next) => {
  const consultation = await Consultation.findByIdAndDelete(req.params.id);
  if (!consultation) return next(new AppError('Consultation not found.', 404));
  await cloudinaryService.deleteAudio(consultation.dispute?.voiceNote?.publicId);
  return success(res, { message: 'Consultation deleted successfully' });
});
