const mongoose = require('mongoose');

/**
 * @desc    Get database status and collection counts
 * @route   GET /api/test/database-status
 * @access  Public
 */
exports.getDatabaseStatus = async (req, res, next) => {
  try {
    const db = mongoose.connection.db;
    
    // Get collection counts
    const collections = {
      carts: await db.collection('carts').countDocuments(),
      orders: await db.collection('orders').countDocuments(),
      reviews: await db.collection('reviews').countDocuments(),
      wishlists: await db.collection('wishlists').countDocuments(),
      products: await db.collection('products').countDocuments(),
      users: await db.collection('users').countDocuments()
    };

    // Get latest documents
    const latestDocuments = {
      cart: await db.collection('carts').findOne({}, { sort: { updatedAt: -1 } }),
      order: await db.collection('orders').findOne({}, { sort: { createdAt: -1 } }),
      review: await db.collection('reviews').findOne({}, { sort: { createdAt: -1 } }),
      wishlist: await db.collection('wishlists').findOne({}, { sort: { updatedAt: -1 } })
    };

    res.json({
      success: true,
      timestamp: new Date().toISOString(),
      collections,
      latestDocuments
    });
  } catch (error) {
    next(error);
  }
};
