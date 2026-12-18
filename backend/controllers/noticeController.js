const asyncHandler = require("express-async-handler");
const Notice = require("../models/Notice");

// @desc    List notices (optionally filter by hostel)
// @route   GET /api/v1/notices
const listNotices = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.hostelId) filter.hostelId = req.query.hostelId;
  const notices = await Notice.find(filter).sort({ createdAt: -1 }).limit(100);
  res.json({ success: true, notices });
});

// @desc    Post a notice (warden)
// @route   POST /api/v1/admin/notices
const createNotice = asyncHandler(async (req, res) => {
  const notice = await Notice.create({ ...req.body, postedBy: req.user.id });

  const io = req.app.get("io");
  io?.to(`hostel:${notice.hostelId}`).emit("notice:new", { notice });

  res.status(201).json({ success: true, notice });
});

module.exports = { listNotices, createNotice };
