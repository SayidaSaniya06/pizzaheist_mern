const mongoose = require('mongoose');

// Define schema for Category
const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true },       // Category name (required)
  slug: { type: String, required: true },       // URL-friendly identifier (required)
  sortOrder: { type: Number, default: 0 }       // Order for displaying categories (default 0)
});

// Export Category model
module.exports = mongoose.model('Category', CategorySchema);
