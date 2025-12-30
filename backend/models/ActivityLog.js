const mongoose = require('mongoose');

/**
 * Activity Log Model
 * Demonstrates: Time-series data, embedded details, polymorphic references
 * NoSQL Concept: Event logging with flexible schema
 */
const activityLogSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  // Polymorphic reference - can reference different models
  resource: {
    type: {
      type: String,
      enum: ['Product', 'Order', 'Review', 'Cart', 'User'],
      required: true
    },
    id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    }
  },
  action: {
    type: String,
    enum: ['view', 'add_to_cart', 'purchase', 'review', 'wishlist', 'search', 'login', 'register'],
    required: true
  },
  // Embedded details (flexible schema)
  details: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  // Session tracking
  session: {
    ip: String,
    userAgent: String,
    device: String,
    location: {
      country: String,
      city: String,
      coordinates: {
        lat: Number,
        lng: Number
      }
    }
  },
  timestamp: {
    type: Date,
    default: Date.now,
    expires: 7776000 // Auto-delete after 90 days (TTL index)
  }
}, {
  timestamps: false
});

// Indexes for time-series queries
activityLogSchema.index({ user: 1, timestamp: -1 });
activityLogSchema.index({ 'resource.type': 1, 'resource.id': 1 });
activityLogSchema.index({ action: 1, timestamp: -1 });
activityLogSchema.index({ timestamp: 1 }, { expireAfterSeconds: 7776000 }); // TTL index

module.exports = mongoose.model('ActivityLog', activityLogSchema);
