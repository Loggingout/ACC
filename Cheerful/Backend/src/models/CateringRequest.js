// CateringRequest.js — a submission from the "Request for Us to Cater" form
const mongoose = require('mongoose');

const cateringRequestSchema = new mongoose.Schema(
  {
    businessName: { type: String, required: true, trim: true },
    businessEmail: { type: String, required: true, trim: true, lowercase: true },
    name: { type: String, required: true, trim: true },
    phoneNumber: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    eventDate: { type: String, required: true },
    eventTime: { type: String, required: true },
    hoursNeeded: { type: Number, required: true, min: 2, max: 168 },
    packageName: { type: String, trim: true, maxlength: 100 },
    addOns: {
      type: [{ name: { type: String, trim: true, maxlength: 200 }, price: { type: String, trim: true, maxlength: 20 } }],
      default: [],
    },
    totalPrice: { type: Number, min: 0 },
    declineReason: { type: String, trim: true, maxlength: 1000 },
    status: {
      type: String,
      enum: ['new', 'contacted', 'confirmed', 'declined'],
      default: 'new',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CateringRequest', cateringRequestSchema);
