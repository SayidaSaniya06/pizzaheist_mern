const Category = require('../models/Category');

// Get category list
exports.list = async (req, res) => {
// Get the sorted category 
const cats = await Category.find().sort({ sortOrder: 1 });
res.json(cats);
}