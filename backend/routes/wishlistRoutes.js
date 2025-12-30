const express = require('express');
const router = express.Router();
const wishlistController = require('../controllers/wishlistController');

router.get('/:userId', wishlistController.getWishlist);
router.post('/:userId/items', wishlistController.addToWishlist);
router.delete('/:userId/items/:itemId', wishlistController.removeFromWishlist);

module.exports = router;
