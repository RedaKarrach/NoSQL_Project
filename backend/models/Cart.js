const mongoose = require('mongoose');

/**
 * Cart Model
 * Represents a user's shopping cart with embedded cart items
 * Demonstrates: Embedded documents pattern
 */
const cartSchema = new mongoose.Schema({
  // Reference to User
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  // Embedded cart items (denormalized for performance)
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: [1, 'Quantity must be at least 1'],
      default: 1
    },
    // Embedded product snapshot (price at time of adding to cart)
    priceAtAdd: {
      type: Number,
      required: true
    },
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  // Computed totals (can be calculated or stored)
  totalItems: {
    type: Number,
    default: 0
  },
  totalPrice: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Calculate totals before saving
cartSchema.pre('save', function(next) {
  this.totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
  this.totalPrice = this.items.reduce((sum, item) => sum + (item.priceAtAdd * item.quantity), 0);
  next();
});

module.exports = mongoose.model('Cart', cartSchema);
