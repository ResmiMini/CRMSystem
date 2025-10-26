const express = require("express");
const router = express.Router();
const { getAllCases, createCase, updateCase } = require("../controllers/caseController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);
router.get("/", getAllCases);
router.post("/", createCase);
router.patch("/:id", updateCase);

module.exports = router;
