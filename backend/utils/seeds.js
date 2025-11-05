require('dotenv').config({ path: __dirname + '/../.env' }); // Load .env from backend root

const connectDB = require('../config/db'); // DB connection
const Category = require('../models/Category');
const Product = require('../models/Product');

async function seed() {
  try {
    // Connect to MongoDB
    await connectDB();

    // Clear existing data
    await Category.deleteMany({});
    await Product.deleteMany({});

    // Insert categories
    const categories = await Category.insertMany([
      { name: 'Unlimited Pizza - Offline', slug: 'unlimited-pizza-offline', sortOrder: 1 },
      { name: 'Chinese - Newly Added', slug: 'chinese-newly-added', sortOrder: 2 },
      { name: 'Full Pizza @69 Only', slug: 'full-pizza-69', sortOrder: 3 },
      { name: 'Students Pizza', slug: 'students-pizza', sortOrder: 4 },
      { name: 'Burger Heist', slug: 'burger-heist', sortOrder: 5 },
      { name: 'Meals & Combos', slug: 'meals-combos', sortOrder: 6 },
      { name: 'Pizza Mania', slug: 'pizza-mania', sortOrder: 7 },
      { name: 'Beverages', slug: 'beverages', sortOrder: 8 },
      { name: 'Cheese Triple Veg', slug: 'cheese-triple-veg', sortOrder: 9 },
      { name: 'Cheese Double Veg', slug: 'cheese-double-veg', sortOrder: 10 },
      { name: 'Classic Single', slug: 'classic-single', sortOrder: 11 }
    ]);

    // Insert products
    const products = [
      {
        name: 'Book Your Seat - Unlimited Pizza',
        imageUrl: 'http://localhost:5000/public/pitzza-1.png',
        discountPercent: 40,
        oldPrice: 500,
        newPrice: 300,
        categoryId: categories[0]._id,
        badgeText: '40% OFF'
      },
      {
        name: 'French Fries With Mayo',
        imageUrl: 'http://localhost:5000/public/chinese-1.png',
        discountPercent: 50,
        oldPrice: 100,
        newPrice: 50,
        categoryId: categories[1]._id,
        badgeText: '50% OFF'
      },
      {
        name: 'Corn Cheese Maggie',
        imageUrl: 'http://localhost:5000/public/chinese-2.png',
        discountPercent: 47,
        oldPrice: 90,
        newPrice: 170,
        categoryId: categories[1]._id,
        badgeText: '47% OFF'
      },
      {
        name: 'Paneer Maggie',
        imageUrl: 'http://localhost:5000/public/chinese-3.png',
        discountPercent: 43,
        oldPrice: 140,
        newPrice: 80,
        categoryId: categories[1]._id,
        badgeText: '43% OFF'
      },
      {
        name: 'Butter Maggie',
        imageUrl: 'http://localhost:5000/public/chinese-4.png',
        discountPercent: 50,
        oldPrice: 140,
        newPrice: 70,
        categoryId: categories[1]._id,
        badgeText: '50% OFF'
      },
      {
        name: 'Masala Maggie',
        imageUrl: 'http://localhost:5000/public/chinese-5.png',
        discountPercent: 40,
        oldPrice: 100,
        newPrice: 60,
        categoryId: categories[1]._id,
        badgeText: '40% OFF'
      },
      {
        name: 'Tawa Fry Momo',
        imageUrl: 'http://localhost:5000/public/chinese-6.png',
        discountPercent: 43,
        oldPrice: 140,
        newPrice: 80,
        categoryId: categories[1]._id,
        badgeText: '43% OFF'
      },
      {
        name: 'Fry Momo',
        imageUrl: 'http://localhost:5000/public/chinese-7.png',
        discountPercent: 45,
        oldPrice: 110,
        newPrice: 60,
        categoryId: categories[1]._id,
        badgeText: '45% OFF'
      },
      {
        name: 'Steam Momo',
        imageUrl: 'http://localhost:5000/public/chinese-8.png',
        discountPercent: 50,
        oldPrice: 100,
        newPrice: 50,
        categoryId: categories[1]._id,
        badgeText: '50% OFF'
      },
      {
        name: 'Medium Size Pizza - 8 Piece @129\-',
        imageUrl: 'http://localhost:5000/public/full-1.png',
        discountPercent: 35,
        oldPrice: 199,
        newPrice: 129,
        categoryId: categories[2]._id,
        badgeText: '35% OFF'
      },
      {
        name: 'Pack Of 4 Slice @ 69\-',
        imageUrl: 'http://localhost:5000/public/full-2.png',
        discountPercent: 51,
        oldPrice: 140,
        newPrice: 69,
        categoryId: categories[2]._id,
        badgeText: '51% OFF'
      },
      {
        name: 'The Backbenchers Pizza 🍕 Loaded With Veggies',
        imageUrl: 'http://localhost:5000/public/students-1.png',
        discountPercent: 46,
        oldPrice: 219,
        newPrice: 119,
        categoryId: categories[3]._id,
        badgeText: '49% OFF'
      },
      {
        name: 'Solo Study Ke liye Panner PIZZA 🍕 With Coke',
        imageUrl: 'http://localhost:5000/public/students-2.png',
        discountPercent: 44,
        oldPrice: 229,
        newPrice: 129,
        categoryId: categories[3]._id,
        badgeText: '44% OFF'
      },
      {
        name: 'Group Study Special Combo 🍕 @499',
        imageUrl: 'http://localhost:5000/public/students-3.png',
        discountPercent: 29,
        oldPrice: 699,
        newPrice: 499,
        categoryId: categories[3]._id,
        badgeText: '29% OFF'
      },
      {
        name: 'Mind Refreshing Pizza Group Study Offer',
        imageUrl: 'http://localhost:5000/public/students-4.png',
        discountPercent: 45,
        oldPrice: 199,
        newPrice: 109,
        categoryId: categories[3]._id,
        badgeText: '45% OFF'
      },
      {
        name: 'French Fries With Mayo',
        imageUrl: 'http://localhost:5000/public/burger-1.png',
        discountPercent: 50,
        oldPrice: 159,
        newPrice: 99,
        categoryId: categories[4]._id,
        badgeText: '50% OFF'
      },
      {
        name: 'Cheese Burger Heist Special 🍔',
        imageUrl: 'http://localhost:5000/public/burger-2.png',
        discountPercent: 50,
        oldPrice: 109,
        newPrice: 69,
        categoryId: categories[4]._id,
        badgeText: '50% OFF'
      },
      {
        name: 'Aloo Tikki Burger 🍔',
        imageUrl: 'http://localhost:5000/public/burger-3.png',
        discountPercent: 50,
        oldPrice: 99,
        newPrice: 59,
        categoryId: categories[4]._id,
        badgeText: '50% OFF'
      },
      {
        name: 'Classic Veggie Burger 🍔',
        imageUrl: 'http://localhost:5000/public/burger-4.png',
        discountPercent: 50,
        oldPrice: 89,
        newPrice: 49,
        categoryId: categories[4]._id,
        badgeText: '50% OFF'
      },
      {
        name: 'STARTER COMBO PIZZA + COKE @109',
        imageUrl: 'http://localhost:5000/public/meal-1.png',
        discountPercent: 50,
        oldPrice: 159,
        newPrice: 99,
        categoryId: categories[5]._id,
        badgeText: 'STUDENT'
      },
      {
        name: '129 Party Combo 🍕',
        imageUrl: 'http://localhost:5000/public/meal-2.png',
        discountPercent: 50,
        oldPrice: 299,
        newPrice: 129,
        categoryId: categories[5]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Night HEIST COMBO With 8 Pizza , 2 Burger , 4 .coke',
        imageUrl: 'http://localhost:5000/public/meal-3.png',
        discountPercent: 50,
        oldPrice: 2599,
        newPrice: 1999,
        categoryId: categories[5]._id,
        badgeText: 'STUDENT'
      },
      {
        name: '6 Pizza + 2 Burger + 2 Large Coke Combo',
        imageUrl: 'http://localhost:5000/public/meal-4.png',
        discountPercent: 50,
        oldPrice: 1799,
        newPrice: 1499,
        categoryId: categories[5]._id,
        badgeText: 'STUDENT'
      },
      {
        name: '4 Regular Pizza + 2 Burger + 2 Coke Meal Combos',
        imageUrl: 'http://localhost:5000/public/meal-5.png',
        discountPercent: 50,
        oldPrice: 1149,
        newPrice: 999,
        categoryId: categories[5]._id,
        badgeText: 'STUDENT'
      },
      {
        name: '4 Pizza + 2 Burger + 2 Coke Combo',
        imageUrl: 'http://localhost:5000/public/meal-5.png',
        discountPercent: 50,
        oldPrice: 1149,
        newPrice: 999,
        categoryId: categories[5]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Fresh Veggie',
        imageUrl: 'http://localhost:5000/public/mania-1.png',
        discountPercent: 50,
        oldPrice: 249,
        newPrice: 189,
        categoryId: categories[6]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Deluxe Veggie',
        imageUrl: 'http://localhost:5000/public/mania-2.png',
        discountPercent: 50,
        oldPrice: 279,
        newPrice: 199,
        categoryId: categories[6]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Mexican Green Wave',
        imageUrl: 'http://localhost:5000/public/mania-3.png',
        discountPercent: 50,
        oldPrice: 199,
        newPrice: 169,
        categoryId: categories[6]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Vegie Paradise',
        imageUrl: 'http://localhost:5000/public/mania-4.png',
        discountPercent: 50,
        oldPrice: 199,
        newPrice: 169,
        categoryId: categories[6]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Farmhouse',
        imageUrl: 'http://localhost:5000/public/mania-5.png',
        discountPercent: 50,
        oldPrice: 199,
        newPrice: 169,
        categoryId: categories[6]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Margherita',
        imageUrl: 'http://localhost:5000/public/mania-6.png',
        discountPercent: 50,
        oldPrice: 149,
        newPrice: 119,
        categoryId: categories[6]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Coca Cola',
        imageUrl: 'http://localhost:5000/public/beverages-1.png',
        discountPercent: 50,
        oldPrice: 25,
        newPrice: 20,
        categoryId: categories[7]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Thums Up',
        imageUrl: 'http://localhost:5000/public/beverages-2.png',
        discountPercent: 50,
        oldPrice: 25,
        newPrice: 25,
        categoryId: categories[7]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Pepsi',
        imageUrl: 'http://localhost:5000/public/beverages-3.png',
        discountPercent: 50,
        oldPrice: 25,
        newPrice: 20,
        categoryId: categories[7]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Mineral Water',
        imageUrl: 'http://localhost:5000/public/beverages-4.png',
        discountPercent: 50,
        oldPrice: 20,
        newPrice: 20,
        categoryId: categories[7]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Appy Fizz',
        imageUrl: 'http://localhost:5000/public/beverages-5.png',
        discountPercent: 50,
        oldPrice: 25,
        newPrice: 25,
        categoryId: categories[7]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Mirinda',
        imageUrl: 'http://localhost:5000/public/beverages-6.png',
        discountPercent: 50,
        oldPrice: 25,
        newPrice: 25,
        categoryId: categories[7]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Cheesy Heist Special With Hot Chilli',
        imageUrl: 'http://localhost:5000/public/triple-1.png',
        discountPercent: 50,
        oldPrice: 189,
        newPrice: 149,
        categoryId: categories[8]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Corn + Capsicum + Onion',
        imageUrl: 'http://localhost:5000/public/triple-2.png',
        discountPercent: 50,
        oldPrice: 189,
        newPrice: 149,
        categoryId: categories[8]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Tomato + Capsicum + Paneer',
        imageUrl: 'http://localhost:5000/public/triple-3.png',
        discountPercent: 50,
        oldPrice: 189,
        newPrice: 149,
        categoryId: categories[8]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Panner + Corn + Mushroom',
        imageUrl: 'http://localhost:5000/public/triple-4.png',
        discountPercent: 50,
        oldPrice: 189,
        newPrice: 149,
        categoryId: categories[8]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Mushroom + Onion + Capsicum',
        imageUrl: 'http://localhost:5000/public/triple-5.png',
        discountPercent: 50,
        oldPrice: 189,
        newPrice: 149,
        categoryId: categories[8]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Onion + Capsicum + Tomato',
        imageUrl: 'http://localhost:5000/public/triple-5.png',
        discountPercent: 50,
        oldPrice: 189,
        newPrice: 149,
        categoryId: categories[8]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Pizza Heist Chilli Special',
        imageUrl: 'http://localhost:5000/public/double-1.png',
        discountPercent: 50,
        oldPrice: 149,
        newPrice: 109,
        categoryId: categories[9]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Tomato + Panner',
        imageUrl: 'http://localhost:5000/public/double-2.png',
        discountPercent: 50,
        oldPrice: 149,
        newPrice: 109,
        categoryId: categories[9]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Capsicum + Onion',
        imageUrl: 'http://localhost:5000/public/double-3.png',
        discountPercent: 50,
        oldPrice: 149,
        newPrice: 109,
        categoryId: categories[9]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Panner + Corn',
        imageUrl: 'http://localhost:5000/public/double-4.png',
        discountPercent: 50,
        oldPrice: 149,
        newPrice: 109,
        categoryId: categories[9]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Corn + Onion',
        imageUrl: 'http://localhost:5000/public/double-5.png',
        discountPercent: 50,
        oldPrice: 149,
        newPrice: 109,
        categoryId: categories[9]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Onion + Tomato',
        imageUrl: 'http://localhost:5000/public/double-6.png',
        discountPercent: 50,
        oldPrice: 149,
        newPrice: 109,
        categoryId: categories[9]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Cheese + Jalpeno',
        imageUrl: 'http://localhost:5000/public/classic-1.png',
        discountPercent: 50,
        oldPrice: 99,
        newPrice: 79,
        categoryId: categories[10]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Cheese + Paneer',
        imageUrl: 'http://localhost:5000/public/classic-2.png',
        discountPercent: 50,
        oldPrice: 99,
        newPrice: 79,
        categoryId: categories[10]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Cheese + Capsicum',
        imageUrl: 'http://localhost:5000/public/classic-3.png',
        discountPercent: 50,
        oldPrice: 99,
        newPrice: 79,
        categoryId: categories[10]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Cheese + Onion',
        imageUrl: 'http://localhost:5000/public/classic-4.png',
        discountPercent: 50,
        oldPrice: 99,
        newPrice: 79,
        categoryId: categories[10]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'Cheese + Corn',
        imageUrl: 'http://localhost:5000/public/classic-5.png',
        discountPercent: 50,
        oldPrice: 99,
        newPrice: 79,
        categoryId: categories[10]._id,
        badgeText: 'STUDENT'
      },
      {
        name: 'CHHESE + TOMATO',
        imageUrl: 'http://localhost:5000/public/classic-6.png',
        discountPercent: 50,
        oldPrice: 99,
        newPrice: 79,
        categoryId: categories[10]._id,
        badgeText: 'STUDENT'
      },
    ];

    await Product.insertMany(products);

    console.log('Database seeded successfully');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err.message);
    process.exit(1);
  }
}

// Run the seeding script
seed();
