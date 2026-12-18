const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/auth");
const { submitLeave, getMyLeaves } = require("../controllers/leaveController");

router.use(protect, authorize("student"));
router.post("/", submitLeave);
router.get("/me", getMyLeaves);

module.exports = router;
