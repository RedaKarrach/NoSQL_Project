const express = require('express');
const router = express.Router();
const {
  createOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
  getAllOrders
} = require('../controllers/orderController');
const { orderValidation, validate } = require('../middleware/validator');

// Order routes
router.post('/', orderValidation, validate, createOrder);
router.get('/', getAllOrders);
router.get('/user/:id', getUserOrders);
router.get('/:id', getOrderById);
router.put('/:id/status', updateOrderStatus);

module.exports = router;
