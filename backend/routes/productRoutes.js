const express = require('express');
const router = express.Router();
const { list } = require("../controllers/productController");

router.get('/list', list); // Get products list

module.exports = router;