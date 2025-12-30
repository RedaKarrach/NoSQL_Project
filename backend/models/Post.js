const mongoose = require('mongoose');

// NoSQL Concept: References (like foreign keys in SQL, but more flexible)
const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  // Reference to User collection (NoSQL Reference pattern)
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // Embedded array of tags (denormalization - NoSQL advantage)
  tags: [String],
  // Nested object for metadata
  metadata: {
    views: { type: Number, default: 0 },
    likes: { type: Number, default: 0 }
  },
  // Array of embedded objects for comments
  comments: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    text: String,
    createdAt: { type: Date, default: Date.now }
  }],
  published: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Post', postSchema);
