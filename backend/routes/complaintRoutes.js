const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/auth");
const { raiseComplaint, getMyComplaints } = require("../controllers/complaintController");

router.use(protect, authorize("student"));
router.post("/", raiseComplaint);
router.get("/me", getMyComplaints);

module.exports = router;
