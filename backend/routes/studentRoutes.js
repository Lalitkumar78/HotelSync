const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/auth");
const { getMe, updateMe, setRoommatePreference } = require("../controllers/studentController");

router.use(protect, authorize("student"));
router.get("/me", getMe);
router.put("/me", updateMe);
router.post("/me/roommate-preference", setRoommatePreference);

module.exports = router;
