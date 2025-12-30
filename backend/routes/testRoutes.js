const express = require('express');
const router = express.Router();
const { getDatabaseStatus } = require('../controllers/testController');

router.get('/database-status', getDatabaseStatus);

module.exports = router;
