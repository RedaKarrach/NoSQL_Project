const Wishlist = require('../models/Wishlist');
const Product = require('../models/Product');

/**
 * @desc    Get user's wishlist
 * @route   GET /api/wishlist/:userId
 * @access  Private
 */
exports.getWishlist = async (req, res, next) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.params.userId })
      .populate('items.product', 'name price images stock');

    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.params.userId, items: [] });
    }

    res.json({
      success: true,
      data: wishlist
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Add item to wishlist
 * @route   POST /api/wishlist/:userId/items
 * @access  Private
 */
exports.addToWishlist = async (req, res, next) => {
  try {
    const { productId } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    let wishlist = await Wishlist.findOne({ user: req.params.userId });

    if (!wishlist) {
      wishlist = new Wishlist({ user: req.params.userId, items: [] });
    }

    // Check if already in wishlist
    const exists = wishlist.items.find(item => item.product.toString() === productId);
    if (exists) {
      return res.status(400).json({
        success: false,
        error: 'Product already in wishlist'
      });
    }

    wishlist.items.push({
      product: productId,
      productSnapshot: {
        name: product.name,
        price: product.price,
        image: product.images[0],
        inStock: product.stock > 0
      }
    });

    await wishlist.save();
    await wishlist.populate('items.product', 'name price images stock');

    res.json({
      success: true,
      data: wishlist
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Remove item from wishlist
 * @route   DELETE /api/wishlist/:userId/items/:itemId
 * @access  Private
 */
exports.removeFromWishlist = async (req, res, next) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.params.userId });

    if (!wishlist) {
      return res.status(404).json({
        success: false,
        error: 'Wishlist not found'
      });
    }

    wishlist.items = wishlist.items.filter(item => item._id.toString() !== req.params.itemId);
    await wishlist.save();
    await wishlist.populate('items.product', 'name price images stock');

    res.json({
      success: true,
      data: wishlist
    });
  } catch (error) {
    next(error);
  }
};

module.exports = exports;
