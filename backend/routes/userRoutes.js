const express = require('express');
const router = express.Router();
const {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  addShippingAddress
} = require('../controllers/userController');
const { userValidation, validate } = require('../middleware/validator');

router.post('/', userValidation, validate, createUser);
router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.put('/:id', updateUser);
router.post('/:id/addresses', addShippingAddress);

module.exports = router;
