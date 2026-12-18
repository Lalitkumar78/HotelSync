const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/auth");
const { requestVisitorPass, getMyVisitors } = require("../controllers/visitorController");

router.use(protect, authorize("student"));
router.post("/request", requestVisitorPass);
router.get("/me", getMyVisitors);

module.exports = router;
