const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/auth");
const { submitApplication, getMyApplications } = require("../controllers/applicationController");

router.use(protect, authorize("student"));
router.post("/", submitApplication);
router.get("/me", getMyApplications);

module.exports = router;
