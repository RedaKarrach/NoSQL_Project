const mongoose = require('mongoose');

/**
 * Category Model
 * Demonstrates: Hierarchical data with embedded subcategories, self-references
 * NoSQL Concept: Tree structure with embedded documents
 */
const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  description: String,
  image: String,
  // Parent category reference (for hierarchy)
  parent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    default: null
  },
  // Embedded subcategories array
  subcategories: [{
    name: String,
    slug: String,
    description: String,
    image: String,
    isActive: {
      type: Boolean,
      default: true
    }
  }],
  // Embedded metadata
  metadata: {
    productCount: {
      type: Number,
      default: 0
    },
    viewCount: {
      type: Number,
      default: 0
    },
    featured: {
      type: Boolean,
      default: false
    },
    order: {
      type: Number,
      default: 0
    }
  },
  // Embedded SEO data
  seo: {
    title: String,
    description: String,
    keywords: [String]
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

categorySchema.index({ slug: 1 });
categorySchema.index({ parent: 1 });

module.exports = mongoose.model('Category', categorySchema);
