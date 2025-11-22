// seed.js
// ---------------------------------------------------------
// Purpose: Seed MongoDB with an admin user and sample products
// Usage:   node seed.js
// ---------------------------------------------------------

import 'dotenv/config';
import connectDB from './config/db.js';
import User from './models/User.js';
import Product from './models/Product.js';
import mongoose from 'mongoose';

// Immediately-invoked async function
const run = async () => {
  try {
    // 🔹 Connect to database
    await connectDB(process.env.MONGO_URI);
    console.log('✅ MongoDB connected.');

    // 🔹 Clear existing data (optional, for fresh start)
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('🧹 Cleared existing Users and Products.');

    // 🔹 Create an admin account
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@techstore.test',
      password: 'admin123',
      role: 'admin', // match your current role system
    });
    console.log('👑 Admin user created.');

    // 🔹 Sample products
    const sampleProducts = [
      {
        title: 'iPhone 15 Pro',
        description: 'Apple’s latest smartphone with A17 chip and 48MP camera',
        price: 899,
        category: 'Smartphones',
        brand: 'Apple',
        images: [
          'https://store.storeimages.cdn-apple.com/iphone15pro.jpg',
        ],
        stock: 15,
      },
      {
        title: 'MacBook Air M3',
        description: 'Lightweight laptop with Apple M3 chip and Retina display',
        price: 1299,
        category: 'Laptops',
        brand: 'Apple',
        images: [
          'https://store.storeimages.cdn-apple.com/macbookair.jpg',
        ],
        stock: 10,
      },
      {
        title: 'Sony WH-1000XM5',
        description: 'Noise-cancelling wireless headphones with 30-hour battery',
        price: 349,
        category: 'Audio',
        brand: 'Sony',
        images: [
          'https://www.sony.com/wh1000xm5.jpg',
        ],
        stock: 25,
      },
      {
        title: 'Lenovo Legion 7i',
        description: 'High-performance gaming laptop with RTX 4070 GPU',
        price: 1799,
        category: 'Laptops',
        brand: 'Lenovo',
        images: [
          'https://p1-ofp.static.pub/lenovo.com/legion7i.jpg',
        ],
        stock: 8,
      },
      {
        title: 'Logitech MX Master 3S',
        description: 'Ergonomic wireless mouse for productivity and gaming',
        price: 99,
        category: 'Accessories',
        brand: 'Logitech',
        images: [
          'https://resource.logitech.com/mxmaster3s.jpg',
        ],
        stock: 30,
      },
    ];

    // 🔹 Insert sample products into DB
    await Product.insertMany(sampleProducts);
    console.log(`🛍️ ${sampleProducts.length} products inserted.`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('---------------------------------------------');
    console.log('Admin Login: admin@techstore.test');
    console.log('Password: admin123');
    console.log('---------------------------------------------');

    process.exit();
  } catch (err) {
    console.error('❌ Error seeding data:', err);
    process.exit(1);
  }
};

run();
