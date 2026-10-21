const { body, param } = require('express-validator');

const createConsultationValidator = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone is required')
    .isLength({ max: 30 })
    .matches(/^[0-9+\-\s()]{6,30}$/)
    .withMessage('Phone number format is invalid'),
  body('service').optional({ nullable: true }).custom((value) =>
    /^[a-f\d]{24}$/i.test(value) || /^[a-z0-9-]+$/i.test(value),
  ).withMessage('Service must be a valid service id or slug'),
  body('preferredDate').optional().trim(),
  body('preferredTime').optional().trim(),
  body('hasDispute').isIn(['yes', 'no']).withMessage('Please specify whether there is an active dispute.'),
  body('disputeType').if((value, { req }) => req.body.hasDispute === 'yes')
    .trim().notEmpty().withMessage('Please select the dispute type.')
    .isIn(['commercial', 'labor', 'real-estate', 'family', 'administrative', 'other'])
    .withMessage('Please select a valid dispute type.'),
];

const idParamValidator = [param('id').isMongoId().withMessage('Invalid consultation id')];

const statusValidator = [
  param('id').isMongoId().withMessage('Invalid consultation id'),
  body('status').isIn(['new', 'contacted', 'completed', 'cancelled']).withMessage('Invalid status'),
];

module.exports = { createConsultationValidator, idParamValidator, statusValidator };
