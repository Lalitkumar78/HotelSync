const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const { listNotices } = require("../controllers/noticeController");

router.get("/", protect, listNotices);

module.exports = router;
