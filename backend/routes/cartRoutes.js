const express = require('express');
const router = express.Router();
const {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
} = require('../controllers/cartController');

router.get('/:userId', getCart);
router.post('/:userId/items', addToCart);
router.put('/:userId/items/:itemId', updateCartItem);
router.delete('/:userId/items/:itemId', removeFromCart);
router.delete('/:userId', clearCart);

module.exports = router;
