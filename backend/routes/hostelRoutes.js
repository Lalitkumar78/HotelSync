const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const { listHostels, getAvailableRooms } = require("../controllers/hostelController");

router.get("/", protect, listHostels);
router.get("/:id/rooms/available", protect, getAvailableRooms);

module.exports = router;
