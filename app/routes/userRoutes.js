const express = require('express');
const router = express.Router();

// Import controllers
const {
  getUsers,
  getUserById,
  updateUser,
  deleteUser
} = require('../controllers/userController'); // <-- Make sure this path is correct

// Import auth middleware
const { protect } = require('../middleware/authMiddleware');

// Routes
router.get('/', protect, getUsers);         // Line 16 might be here
router.get('/:id', protect, getUserById);
router.patch('/:id', protect, updateUser);
router.delete('/:id', protect, deleteUser);

module.exports = router;
