const mongoose = require('mongoose');

/**
 * Wishlist Model
 * Demonstrates: Array of references, embedded product snapshots
 * NoSQL Concept: Denormalization for performance
 */
const wishlistSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  // Array of wishlist items with embedded data
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    // Denormalized data for quick access
    productSnapshot: {
      name: String,
      price: Number,
      image: String,
      inStock: Boolean
    },
    addedAt: {
      type: Date,
      default: Date.now
    },
    // Embedded price alert
    priceAlert: {
      enabled: {
        type: Boolean,
        default: false
      },
      targetPrice: Number,
      notified: {
        type: Boolean,
        default: false
      }
    },
    notes: String,
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    }
  }],
  // Sharing settings
  privacy: {
    type: String,
    enum: ['private', 'friends', 'public'],
    default: 'private'
  },
  sharedWith: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }]
}, {
  timestamps: true
});

wishlistSchema.index({ user: 1 });

module.exports = mongoose.model('Wishlist', wishlistSchema);
