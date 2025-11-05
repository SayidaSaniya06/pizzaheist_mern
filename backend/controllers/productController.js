const Product = require('../models/Product');

// Controller function to get list of products
exports.list = async (req, res) => {
  // Get categoryId from query params if provided
  const { categoryId } = req.query;

  // Build filter object
  const filter = {};
  if (categoryId) filter.categoryId = categoryId; // Filter by category if specified

  // Fetch products from database (limit to 200)
  const products = await Product.find(filter).limit(200);

  // Send products as JSON response
  res.json(products);
};
