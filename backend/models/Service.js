const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, enum: ['Hair', 'Makeup', 'Skin', 'Nails', 'Bridal'], required: true },
  subCategory: { type: String },
  description: { type: String, required: true },
  benefits: [{ type: String }],
  duration: { type: Number, required: true }, // in minutes
  price: { type: Number, required: true },
  image: { type: String }, // Cloudinary URL
  beforeAfterGallery: [{ type: String }],
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  isPopular: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);
