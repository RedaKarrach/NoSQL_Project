require('dotenv').config();
const mongoose = require('mongoose');
const Review = require('./models/Review');
const Category = require('./models/Category');
const Wishlist = require('./models/Wishlist');
const ActivityLog = require('./models/ActivityLog');
const Product = require('./models/Product');
const User = require('./models/User');

/**
 * Seed script for additional NoSQL collections
 * Demonstrates various MongoDB/NoSQL concepts
 */

const seedAdditionalData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('📊 MongoDB Connected');

    // Get existing users and products
    const users = await User.find();
    const products = await Product.find();

    if (users.length === 0 || products.length === 0) {
      console.log('❌ Please run the main seed script first!');
      process.exit(1);
    }

    // Clear existing data
    await Review.deleteMany({});
    await Category.deleteMany({});
    await Wishlist.deleteMany({});
    await ActivityLog.deleteMany({});

    console.log('🗑️  Cleared existing additional data');

    // ==========================================
    // CATEGORIES (Hierarchical Structure)
    // ==========================================
    const categories = await Category.create([
      {
        name: 'Electronics',
        slug: 'electronics',
        description: 'Electronic devices and gadgets',
        image: 'https://via.placeholder.com/300x200?text=Electronics',
        subcategories: [
          {
            name: 'Smartphones',
            slug: 'smartphones',
            description: 'Mobile phones and accessories',
            isActive: true
          },
          {
            name: 'Laptops',
            slug: 'laptops',
            description: 'Laptops and notebooks',
            isActive: true
          },
          {
            name: 'Audio',
            slug: 'audio',
            description: 'Headphones, speakers, and audio equipment',
            isActive: true
          }
        ],
        metadata: {
          productCount: 15,
          viewCount: 1250,
          featured: true,
          order: 1
        },
        seo: {
          title: 'Electronics & Gadgets | ShopHub',
          description: 'Shop the latest electronics and tech gadgets',
          keywords: ['electronics', 'gadgets', 'tech', 'smartphones']
        }
      },
      {
        name: 'Fashion',
        slug: 'fashion',
        description: 'Clothing and fashion accessories',
        image: 'https://via.placeholder.com/300x200?text=Fashion',
        subcategories: [
          {
            name: 'Men\'s Clothing',
            slug: 'mens-clothing',
            description: 'Men\'s fashion and apparel',
            isActive: true
          },
          {
            name: 'Women\'s Clothing',
            slug: 'womens-clothing',
            description: 'Women\'s fashion and apparel',
            isActive: true
          },
          {
            name: 'Accessories',
            slug: 'accessories',
            description: 'Fashion accessories and jewelry',
            isActive: true
          }
        ],
        metadata: {
          productCount: 45,
          viewCount: 3400,
          featured: true,
          order: 2
        },
        seo: {
          title: 'Fashion & Clothing | ShopHub',
          description: 'Discover the latest fashion trends',
          keywords: ['fashion', 'clothing', 'apparel', 'style']
        }
      },
      {
        name: 'Home & Living',
        slug: 'home-living',
        description: 'Home decor and living essentials',
        image: 'https://via.placeholder.com/300x200?text=Home',
        subcategories: [
          {
            name: 'Furniture',
            slug: 'furniture',
            description: 'Home and office furniture',
            isActive: true
          },
          {
            name: 'Kitchen',
            slug: 'kitchen',
            description: 'Kitchen appliances and tools',
            isActive: true
          }
        ],
        metadata: {
          productCount: 28,
          viewCount: 890,
          featured: false,
          order: 3
        }
      }
    ]);

    console.log(`✅ Created ${categories.length} categories with embedded subcategories`);

    // ==========================================
    // REVIEWS (One-to-Many with Embedded Data)
    // ==========================================
    const reviews = [];
    
    // Create 3-5 reviews per product
    for (let i = 0; i < Math.min(5, products.length); i++) {
      const product = products[i];
      const reviewCount = Math.floor(Math.random() * 3) + 3;

      for (let j = 0; j < reviewCount; j++) {
        const randomUser = users[Math.floor(Math.random() * users.length)];
        const overallRating = Math.floor(Math.random() * 3) + 3; // 3-5 stars

        reviews.push({
          product: product._id,
          user: randomUser._id,
          rating: {
            overall: overallRating,
            quality: Math.floor(Math.random() * 2) + 4,
            value: Math.floor(Math.random() * 2) + 3,
            delivery: Math.floor(Math.random() * 2) + 4
          },
          title: [
            'Great product!',
            'Exceeded expectations',
            'Good value for money',
            'Highly recommend',
            'Satisfied with purchase',
            'Could be better',
            'Amazing quality'
          ][j % 7],
          comment: [
            'This product is exactly what I needed. Great quality and fast shipping!',
            'Very satisfied with this purchase. Would definitely buy again.',
            'Good product overall, but shipping took longer than expected.',
            'Excellent quality! The product looks even better in person.',
            'Decent product for the price. Does what it\'s supposed to do.',
            'I\'m very happy with this purchase. Great customer service too!',
            'The product met all my expectations. Highly recommended!'
          ][j % 7],
          helpful: {
            count: Math.floor(Math.random() * 20),
            voters: []
          },
          replies: j === 0 ? [{
            user: users[0]._id,
            comment: 'Thank you for your feedback! We\'re glad you enjoyed the product.',
            createdAt: new Date(Date.now() - Math.random() * 5 * 24 * 60 * 60 * 1000)
          }] : [],
          verified: Math.random() > 0.3,
          status: 'approved',
          createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000)
        });
      }
    }

    await Review.create(reviews);
    console.log(`✅ Created ${reviews.length} reviews with embedded ratings and replies`);

    // ==========================================
    // WISHLISTS (References with Denormalized Data)
    // ==========================================
    const wishlists = [];

    for (const user of users.slice(1)) { // Skip admin
      const wishlistItems = [];
      const itemCount = Math.floor(Math.random() * 4) + 2;

      for (let i = 0; i < itemCount && i < products.length; i++) {
        const product = products[i];
        wishlistItems.push({
          product: product._id,
          productSnapshot: {
            name: product.name,
            price: product.price,
            image: product.images[0],
            inStock: product.stock > 0
          },
          addedAt: new Date(Date.now() - Math.random() * 15 * 24 * 60 * 60 * 1000),
          priceAlert: {
            enabled: Math.random() > 0.5,
            targetPrice: product.price * 0.85,
            notified: false
          },
          priority: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)]
        });
      }

      wishlists.push({
        user: user._id,
        items: wishlistItems,
        privacy: ['private', 'friends', 'public'][Math.floor(Math.random() * 3)]
      });
    }

    await Wishlist.create(wishlists);
    console.log(`✅ Created ${wishlists.length} wishlists with denormalized product data`);

    // ==========================================
    // ACTIVITY LOGS (Time-Series with Mixed Schema)
    // ==========================================
    const activities = [];
    const actions = ['view', 'add_to_cart', 'purchase', 'review', 'wishlist', 'search'];
    const devices = ['Desktop', 'Mobile', 'Tablet'];

    for (let i = 0; i < 50; i++) {
      const randomUser = users[Math.floor(Math.random() * users.length)];
      const randomProduct = products[Math.floor(Math.random() * products.length)];
      const action = actions[Math.floor(Math.random() * actions.length)];

      activities.push({
        user: randomUser._id,
        resource: {
          type: 'Product',
          id: randomProduct._id
        },
        action: action,
        details: {
          productName: randomProduct.name,
          price: randomProduct.price,
          ...(action === 'search' && { searchTerm: randomProduct.category }),
          ...(action === 'add_to_cart' && { quantity: Math.floor(Math.random() * 3) + 1 })
        },
        session: {
          ip: `192.168.1.${Math.floor(Math.random() * 255)}`,
          userAgent: 'Mozilla/5.0',
          device: devices[Math.floor(Math.random() * devices.length)],
          location: {
            country: 'USA',
            city: ['New York', 'Los Angeles', 'Chicago'][Math.floor(Math.random() * 3)]
          }
        },
        timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000)
      });
    }

    await ActivityLog.create(activities);
    console.log(`✅ Created ${activities.length} activity logs with time-series data`);

    console.log('\n🎉 Additional NoSQL collections seeded successfully!');
    console.log('\n📚 NoSQL Concepts Demonstrated:');
    console.log('   ✓ Embedded Documents (Reviews, Categories)');
    console.log('   ✓ References (Wishlists, Reviews)');
    console.log('   ✓ Denormalization (Wishlist product snapshots)');
    console.log('   ✓ Hierarchical Data (Categories with subcategories)');
    console.log('   ✓ Time-Series Data (Activity Logs)');
    console.log('   ✓ Polymorphic References (Activity Logs)');
    console.log('   ✓ TTL Indexes (Activity Logs auto-expire)');
    console.log('   ✓ Mixed Schema (Activity details)');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedAdditionalData();
