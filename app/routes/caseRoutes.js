
const express = require('express');
const { createCase, updateCase } = require('../controllers/caseController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', protect, createCase);
router.patch('/:id', protect, updateCase);

module.exports = router;
