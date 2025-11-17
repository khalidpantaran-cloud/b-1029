// Seed gym equipment products into the products collection.
// Usage: node .\scripts\seedProducts.js

const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('../models/product.model');

const uri = process.env.ATLAS_URI;
if (!uri) {
  console.error('ATLAS_URI not found in .env');
  process.exit(1);
}

const products = [
  { name: 'Adjustable Dumbbell Set', description: 'Space-saving adjustable dumbbells 5–50 lb.', price: 199.99, imageUrl: 'https://images.unsplash.com/photo-1599058917219-6b7ef0a1d2a1?auto=format&fit=crop&w=800&q=60' },
  { name: 'Olympic Barbell 20kg', description: 'Standard 7ft Olympic barbell, durable steel.', price: 129.99, imageUrl: 'https://images.unsplash.com/photo-1517964101365-6e4d7a110eb8?auto=format&fit=crop&w=800&q=60' },
  { name: 'Weight Plates (Set)', description: 'Rubber coated weight plates set for barbells.', price: 159.99, imageUrl: 'https://images.unsplash.com/photo-1583454110555-21b0f0d9f9b4?auto=format&fit=crop&w=800&q=60' },
  { name: 'Power Rack', description: 'Sturdy power rack with pull-up bar and safety pins.', price: 499.00, imageUrl: 'https://images.unsplash.com/photo-1599058917215-39a1b3f9a0d8?auto=format&fit=crop&w=800&q=60' },
  { name: 'Flat/Incline Bench', description: 'Adjustable bench for presses and rows.', price: 119.99, imageUrl: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=60' },
  { name: 'Kettlebell Set', description: 'Cast iron kettlebells for conditioning and strength.', price: 89.99, imageUrl: 'https://images.unsplash.com/photo-1599058917207-7a48b1a6b4f9?auto=format&fit=crop&w=800&q=60' },
  { name: 'Resistance Bands (5 pc)', description: 'Loop bands for mobility and strength training.', price: 24.99, imageUrl: 'https://images.unsplash.com/photo-1594737625785-4e27b3662d3d?auto=format&fit=crop&w=800&q=60' },
  { name: 'Rowing Machine', description: 'Low-impact full body rowing machine.', price: 799.00, imageUrl: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=60' },
  { name: 'Treadmill', description: 'Folding treadmill with incline and heart-rate monitor.', price: 899.00, imageUrl: 'https://images.unsplash.com/photo-1553456558-aff63285bdd2?auto=format&fit=crop&w=800&q=60' },
  { name: 'Exercise Bike', description: 'Stationary indoor cycling bike with resistance.', price: 399.00, imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=60' },
  { name: 'Pull-up Assist Bands', description: 'Heavy-duty bands to assist pull-ups and stretching.', price: 34.99, imageUrl: 'https://images.unsplash.com/photo-1583454110539-7f8b8f6d6b6d?auto=format&fit=crop&w=800&q=60' },
  { name: 'Medicine Ball', description: 'Durable medicine ball for core training.', price: 39.99, imageUrl: 'https://images.unsplash.com/photo-1599058917201-4a3b1f9f7b2b?auto=format&fit=crop&w=800&q=60' }
];

(async () => {
  try {
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB');

    // Remove existing products to ensure a clean seed
    const removed = await Product.deleteMany({});
    console.log('Removed products count:', removed.deletedCount);

    const inserted = await Product.insertMany(products);
    console.log('Inserted products:', inserted.length);

    await mongoose.disconnect();
    console.log('Done');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed', err);
    process.exit(1);
  }
})();
