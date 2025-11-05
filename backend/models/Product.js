const mongoose = require('mongoose');

// Define schema for Product
const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },           // Product name (required)
  imageUrl: { type: String },                        // URL of product image
  discountPercent: { type: Number, default: 0 },    // Discount percentage (default 0)
  oldPrice: { type: Number, default: 0 },           // Original price before discount
  newPrice: { type: Number, required: true },       // Current price (required)
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' }, // Reference to Category
  badgeText: { type: String }                        // Optional badge text (e.g., "New", "Hot")
});

// Export Product model
module.exports = mongoose.model('Product', ProductSchema);
