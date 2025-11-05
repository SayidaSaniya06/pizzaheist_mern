const express = require('express');
const router = express.Router();
const { list } = require("../controllers/categoryController");

router.get('/list', list); // Get category list

module.exports = router;