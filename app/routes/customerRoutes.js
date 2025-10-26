const express = require("express");
const router = express.Router();
const { getAllCustomers, createCustomer, updateCustomer, deleteCustomer } = require("../controllers/customerController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);
router.get("/", getAllCustomers);
router.post("/", createCustomer);
router.patch("/:id", updateCustomer);
router.delete("/:id", deleteCustomer);

module.exports = router;
