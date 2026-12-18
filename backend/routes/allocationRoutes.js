const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/auth");
const { getMyAllocation } = require("../controllers/allocationController");

router.get("/me", protect, authorize("student"), getMyAllocation);

module.exports = router;
