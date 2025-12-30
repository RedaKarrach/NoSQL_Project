const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getFeaturedProducts
} = require('../controllers/productController');
const { productValidation, validate } = require('../middleware/validator');

// Public routes
router.get('/', getAllProducts);
router.get('/featured/list', getFeaturedProducts);
router.get('/:id', getProductById);

// Admin routes (in production, add auth middleware)
router.post('/', productValidation, validate, createProduct);
router.put('/:id', productValidation, validate, updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;
