const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  specialization: [{ type: String }],
  experienceYears: { type: Number, required: true },
  bio: { type: String },
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  availability: [{
    dayOfWeek: { type: Number }, // 0 = Sunday, 1 = Monday, etc.
    startTime: { type: String }, // '09:00'
    endTime: { type: String }    // '17:00'
  }]
}, { timestamps: true });

module.exports = mongoose.model('Staff', staffSchema);
