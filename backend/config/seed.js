require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Product = require('../models/Product');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/MongoDbP';

// Sample users
const users = [
  {
    _id: new mongoose.Types.ObjectId('6774849b62ed26dcd9bce1c1'),
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    role: 'customer',
    shippingAddresses: [{
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA',
      isDefault: true
    }]
  },
  {
    name: 'Admin User',
    email: 'admin@shophub.com',
    password: 'admin123',
    role: 'admin'
  }
];

// Sample products
const products = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life. Features advanced Bluetooth 5.0 technology for crystal clear audio.',
    price: 149.99,
    category: 'Electronics',
    stock: 50,
    brand: 'SoundPro',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'],
    featured: true,
    ratings: { average: 4.5, count: 128 }
  },
  {
    name: 'Smart Fitness Watch',
    description: 'Track your fitness goals with this advanced smartwatch. Heart rate monitor, GPS, sleep tracking, and 7-day battery life.',
    price: 199.99,
    category: 'Electronics',
    stock: 35,
    brand: 'FitTech',
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'],
    featured: true,
    ratings: { average: 4.7, count: 89 }
  },
  {
    name: 'Leather Messenger Bag',
    description: 'Handcrafted genuine leather messenger bag perfect for work or travel. Multiple compartments and adjustable strap.',
    price: 89.99,
    category: 'Clothing',
    stock: 25,
    brand: 'UrbanStyle',
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400'],
    featured: false,
    ratings: { average: 4.3, count: 56 }
  },
  {
    name: 'Premium Coffee Maker',
    description: 'Programmable coffee maker with thermal carafe. Brew up to 12 cups with customizable strength settings.',
    price: 79.99,
    category: 'Home & Garden',
    stock: 40,
    brand: 'BrewMaster',
    images: ['https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400'],
    featured: true,
    ratings: { average: 4.6, count: 203 }
  },
  {
    name: 'Yoga Mat Premium',
    description: 'Eco-friendly yoga mat with superior grip and cushioning. 6mm thickness, includes carrying strap.',
    price: 39.99,
    category: 'Sports',
    stock: 60,
    brand: 'ZenFit',
    images: ['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400'],
    featured: false,
    ratings: { average: 4.8, count: 142 }
  },
  {
    name: 'Mechanical Gaming Keyboard',
    description: 'RGB backlit mechanical keyboard with custom switches. Perfect for gaming and typing. Programmable keys.',
    price: 129.99,
    category: 'Electronics',
    stock: 30,
    brand: 'GamePro',
    images: ['https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400'],
    featured: true,
    ratings: { average: 4.4, count: 97 }
  },
  {
    name: 'Bestseller Fiction Novel',
    description: 'Award-winning thriller that will keep you on the edge of your seat. A must-read for fiction lovers.',
    price: 24.99,
    category: 'Books',
    stock: 100,
    brand: 'ReadMore Publishing',
    images: ['https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400'],
    featured: false,
    ratings: { average: 4.9, count: 567 }
  },
  {
    name: 'Organic Skincare Set',
    description: 'Complete 5-piece organic skincare set with cleanser, toner, serum, moisturizer, and night cream.',
    price: 69.99,
    category: 'Beauty',
    stock: 45,
    brand: 'PureGlow',
    images: ['https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400'],
    featured: true,
    ratings: { average: 4.7, count: 234 }
  },
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Insulated stainless steel water bottle keeps drinks cold for 24hrs or hot for 12hrs. BPA-free, 32oz capacity.',
    price: 29.99,
    category: 'Sports',
    stock: 75,
    brand: 'HydroLife',
    images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400'],
    featured: false,
    ratings: { average: 4.5, count: 189 }
  },
  {
    name: 'Kids Building Blocks Set',
    description: 'Educational building blocks set with 500 pieces. Develops creativity and motor skills. Ages 3+.',
    price: 49.99,
    category: 'Toys',
    stock: 55,
    brand: 'BrightMind',
    images: ['https://images.unsplash.com/photo-1558877187-bfd2d8c4b3fe?w=400'],
    featured: false,
    ratings: { average: 4.6, count: 321 }
  },
  {
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with precision tracking. Long battery life and comfortable grip.',
    price: 34.99,
    category: 'Electronics',
    stock: 80,
    brand: 'TechGear',
    images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400'],
    featured: false,
    ratings: { average: 4.3, count: 176 }
  },
  {
    name: 'Ceramic Plant Pot Set',
    description: 'Set of 3 modern ceramic plant pots with drainage holes. Perfect for indoor plants and succulents.',
    price: 44.99,
    category: 'Home & Garden',
    stock: 35,
    brand: 'GreenThumb',
    images: ['https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400'],
    featured: false,
    ratings: { average: 4.4, count: 92 }
  }
];

const seedDatabase = async () => {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await Product.deleteMany({});

    // Insert users
    console.log('👥 Creating users...');
    const createdUsers = await User.create(users);
    console.log(`✅ Created ${createdUsers.length} users`);

    // Insert products
    console.log('📦 Creating products...');
    const createdProducts = await Product.create(products);
    console.log(`✅ Created ${createdProducts.length} products`);

    console.log('\n✨ Database seeded successfully!');
    console.log('\n📊 Summary:');
    console.log(`   Users: ${createdUsers.length}`);
    console.log(`   Products: ${createdProducts.length}`);
    console.log('\n🔐 Demo Credentials:');
    console.log('   Email: john@example.com');
    console.log('   Password: password123');
    console.log('   User ID: 6774849b62ed26dcd9bce1c1');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
