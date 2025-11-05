require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db"); // import DB config

const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./routes/productRoutes');

const app = express();
app.use(cors()); // cors middleware
app.use(express.json()); // parse req body to json
app.use('/public', express.static('public')); // public forlder for images

// mounting routes exported by each router files (setting the base path)
app.use("/api/category", categoryRoutes); 
app.use("/api/products", productRoutes);

// connect to DB and start server
connectDB().then(() => {
  app.listen(process.env.PORT || 5000, () => 
    console.log(`Server running on port ${process.env.PORT || 5000}`)
  );
});